const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"


/**
 * FIX: The project uses zod v4. The old "zod-to-json-schema" package only understands zod v3,
 * so it was returning an EMPTY schema ({ "$schema": "..." }) and Gemini was free to return any
 * shape (e.g. "jobRole" instead of "title"). That is why Mongoose threw "Job title is required".
 * zod v4 has its own converter: z.toJSONSchema(). We send it via "responseJsonSchema".
 */
function toGeminiSchema(zodSchema) {
    const jsonSchema = z.toJSONSchema(zodSchema)
    delete jsonSchema.$schema
    return jsonSchema
}


const interviewReportSchema = z.object({
    title: z.string().describe("The job title / position for which the interview report is generated, e.g. 'Senior Frontend Engineer'"),
    requirements: z.array(z.object({
        requirement: z.string().describe("One skill, technology, experience or qualification asked for in the job description"),
        importance: z.enum([ "must-have", "important", "nice-to-have" ]).describe("How important this requirement is in the job description"),
        coverage: z.number().min(0).max(100).describe("How well the candidate's resume/self description covers this requirement, 0-100. Use the full range: 90-100 = clearly proven with real experience, 60-89 = mentioned/used but less depth or years than asked, 30-59 = only related or basic knowledge, 1-29 = very weak hint, 0 = no evidence at all"),
        evidence: z.string().describe("Short quote or reason from the candidate's resume/self description, or 'No evidence' ")
    })).describe("Every requirement found in the job description (normally 6 to 15 items), each checked against the candidate's profile"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
})


/**
 * FIX: the AI was asked to "give a score" and almost always answered ~85.
 * Now the AI lists each job requirement and how well (0-100) the candidate's
 * profile covers it. The match score is the weighted average of those values,
 * so it is a real number (e.g. 62, 74, 88) that changes with the user's inputs.
 *   weight: must-have = 3, important = 2, nice-to-have = 1
 */
const IMPORTANCE_WEIGHT = { "must-have": 3, "important": 2, "nice-to-have": 1 }

function calculateMatchScore(requirements = []) {
    let total = 0
    let earned = 0
    for (const r of requirements) {
        const weight = IMPORTANCE_WEIGHT[ r.importance ] ?? 2
        total += weight
        const coverage = Math.max(0, Math.min(100, Number(r.coverage) || 0))
        earned += weight * (coverage / 100)
    }
    if (total === 0) return 0
    return Math.round((earned / total) * 100)
}


/**
 * Safety net: if the model ever leaves out the title, build one from the job description
 * so the report can still be saved instead of crashing.
 */
function fallbackTitle(jobDescription = "") {
    const firstLine = String(jobDescription).split("\n").map(l => l.trim()).find(Boolean) || ""
    return firstLine ? firstLine.slice(0, 80) : "Untitled Position"
}


function parseJson(text) {
    try {
        return JSON.parse(text)
    } catch {
        // some models wrap JSON in ```json ... ``` fences
        const cleaned = String(text).replace(/```json|```/g, "").trim()
        return JSON.parse(cleaned)
    }
}


async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `Generate an interview report for a candidate with the following details.
The report must contain: the job title (field "title"), the list of requirements from the job description checked one by one against the candidate's resume and self description (field "requirements"), technical questions (each with question, intention, answer), behavioral questions (each with question, intention, answer), skill gaps (each with skill and severity: low / medium / high) and a day-wise preparation plan (each with day, focus and tasks).
Make the assessment specific to the candidate, accurate, and professional.
Be strict and honest when checking requirements: give a high coverage only when the candidate's resume or self description clearly shows that skill or experience (also compare years of experience and level). Do not assume skills that are not mentioned. Use precise values (e.g. 35, 70, 85), not only 0, 50 or 100.

Resume: ${resume || "Not provided"}
Self Description: ${selfDescription || "Not provided"}
Job Description: ${jobDescription}
`

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: toGeminiSchema(interviewReportSchema),
            temperature: 0.2 // same inputs -> (almost) same result
        }
    })

    const raw = parseJson(response.text)

    // accept common alternative key names, just in case
    if (!raw.title) {
        raw.title = raw.jobTitle || raw.job_title || raw.jobRole || raw.job_role || raw.role || fallbackTitle(jobDescription)
    }

    const result = interviewReportSchema.safeParse(raw)
    if (!result.success) {
        const err = new Error("AI returned an invalid interview report. Please try again.")
        err.statusCode = 502
        err.details = result.error.issues
        throw err
    }

    const { requirements, ...report } = result.data

    return {
        ...report,
        matchScore: calculateMatchScore(requirements)
    }
}


async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch({
        headless: true,
        // needed when the backend runs on a Linux host (Render, Railway, VPS, Docker)
        args: [ "--no-sandbox", "--disable-setuid-sandbox" ]
    })

    try {
        const page = await browser.newPage()

        // A4 = 210 x 297 mm, margins 12mm top/bottom and 14mm left/right.
        // 1 mm = 96 / 25.4 px (CSS pixels at 96 dpi)
        const MM = 96 / 25.4
        const MARGIN_Y = 12, MARGIN_X = 14
        const printableWidth = Math.floor((210 - 2 * MARGIN_X) * MM)
        const printableHeight = Math.floor((297 - 2 * MARGIN_Y) * MM)

        // lay the page out at the real printable width so we can measure its height
        await page.setViewport({ width: printableWidth, height: printableHeight })
        await page.emulateMediaType("print")
        await page.setContent(htmlContent, { waitUntil: "networkidle0", timeout: 30000 })

        // remove body margins the AI may add (puppeteer margins are used instead)
        await page.addStyleTag({ content: "html, body { margin: 0 !important; padding-top: 0 !important; padding-bottom: 0 !important; }" })

        // height of the content when laid out at a given page width
        const measureHeight = async (width) => {
            await page.setViewport({ width: Math.round(width), height: printableHeight })
            return page.evaluate(() => Math.max(
                document.documentElement.scrollHeight,
                document.body ? document.body.scrollHeight : 0
            ))
        }

        // FIX: resume must always be ONE page.
        // When printing with scale s, Chrome lays the page out at (width / s), so text
        // re-wraps. Binary-search the biggest scale where the content still fits one page.
        let scale = 1
        if (await measureHeight(printableWidth) > printableHeight) {
            let low = 0.3, high = 1
            for (let i = 0; i < 8; i++) {
                const mid = (low + high) / 2
                const height = await measureHeight(printableWidth / mid)
                if (height * mid <= printableHeight * 0.98) low = mid
                else high = mid
            }
            scale = low
        }

        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            scale,
            pageRanges: "1", // safety net: never output a second page
            margin: {
                top: `${MARGIN_Y}mm`,
                bottom: `${MARGIN_Y}mm`,
                left: `${MARGIN_X}mm`,
                right: `${MARGIN_X}mm`
            }
        })

        // puppeteer returns a Uint8Array; convert so express sends real PDF bytes
        return Buffer.from(pdfBuffer)
    } finally {
        await browser.close()
    }
}


async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The full HTML document of the resume which can be converted to PDF using puppeteer")
    })

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume || "Not provided"}
                        Self Description: ${selfDescription || "Not provided"}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume MUST fit on exactly ONE A4 page when converted to PDF (about 350-500 words): keep the summary to 2-3 lines, use short bullet points (max 3-4 per job/project), body font-size 10.5-11pt, compact spacing, and do not add any page margins or padding on the body (the PDF tool adds margins). Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                        Use only inline CSS and system fonts (no external links), so it renders offline.
                    `

    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: toGeminiSchema(resumePdfSchema),
        }
    })

    const jsonContent = parseJson(response.text)
    const html = jsonContent.html || jsonContent.resume || jsonContent.content

    if (!html || typeof html !== "string") {
        const err = new Error("AI did not return resume HTML. Please try again.")
        err.statusCode = 502
        throw err
    }

    return generatePdfFromHtml(html)
}


module.exports = {
    generateInterviewReport,
    generateResumePdf,
    // exported for testing
    interviewReportSchema,
    calculateMatchScore,
    toGeminiSchema,
    generatePdfFromHtml
}
