import React, { useState, useRef } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useinterview.js'
import { useNavigate, Link } from 'react-router'
import LogoutButton from '../../auth/components/LogoutButton'

const MAX_JD = 5000

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ fileName, setFileName ] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[ 0 ]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (data?._id) navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return (
            <main className='loading-screen' aria-busy="true">
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    return (
        <div className='home-page'>

            {/* Top bar */}
            <div className='home-topbar'>
                <LogoutButton />
            </div>

            {/* Page Header */}
            <header className='page-header'>
                <h1>Create Your Custom <span className='highlight'>Interview Plan</span></h1>
                <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </header>

            {/* Main Card */}
            <main className='interview-card'>
                <div className='interview-card__body'>

                    {/* Left Panel - Job Description */}
                    <section className='panel panel--left' aria-labelledby='jd-title'>
                        <div className='panel__header'>
                            <span className='panel__icon' aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                            </span>
                            <h2 id='jd-title'><label htmlFor='jobDescription'>Target Job Description</label></h2>
                            <span className='badge badge--required'>Required</span>
                        </div>
                        <textarea
                            id='jobDescription'
                            name='jobDescription'
                            value={jobDescription}
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className='panel__textarea'
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={MAX_JD}
                            required
                            aria-describedby='jd-count'
                        />
                        <div className='char-counter' id='jd-count'>{jobDescription.length} / {MAX_JD} chars</div>
                    </section>

                    {/* Right Panel - Profile */}
                    <section className='panel panel--right' aria-labelledby='profile-title'>
                        <div className='panel__header'>
                            <span className='panel__icon' aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2 id='profile-title'>Your Profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <div className='section-label'>
                                <span id='resume-label'>Upload Resume</span>
                                <span className='badge badge--best'>Best Results</span>
                            </div>
                            <label className={`dropzone ${fileName ? 'dropzone--filled' : ''}`} htmlFor='resume'>
                                <span className='dropzone__icon' aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <span className='dropzone__title'>{fileName || 'Click to upload or drag & drop'}</span>
                                <span className='dropzone__subtitle'>{fileName ? 'Click to choose a different file' : 'PDF or DOCX (Max 5MB)'}</span>
                                <input
                                    ref={resumeInputRef}
                                    className='sr-only'
                                    type='file' id='resume' name='resume' accept='.pdf,.docx'
                                    aria-labelledby='resume-label'
                                    onChange={(e) => setFileName(e.target.files[ 0 ]?.name || "")} />
                            </label>
                        </div>

                        {/* OR Divider */}
                        <div className='or-divider' aria-hidden="true"><span>OR</span></div>

                        {/* Quick Self-Description */}
                        <div className='self-description'>
                            <label className='section-label' htmlFor='selfDescription'>Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id='selfDescription'
                                name='selfDescription'
                                className='panel__textarea panel__textarea--short'
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        {/* Info Box */}
                        <div className='info-box'>
                            <span className='info-box__icon' aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9.5" /><line x1="12" y1="11" x2="12" y2="16.5" /><line x1="12" y1="7.6" x2="12.01" y2="7.6" /></svg>
                            </span>
                            <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </section>
                </div>

                {/* Card Footer */}
                <div className='interview-card__footer'>
                    <span className='footer-info'>AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button
                        type='button'
                        onClick={handleGenerateReport}
                        className='generate-btn'>
                        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </main>

            {/* Recent Reports List */}
            {reports.length > 0 && (
                <section className='recent-reports' aria-labelledby='recent-title'>
                    <h2 id='recent-title'>My Recent Interview Plans</h2>
                    <ul className='reports-list'>
                        {reports.map(report => (
                            <li key={report._id} className='report-item'>
                                <Link to={`/interview/${report._id}`} className='report-item__link'>
                                    <div className='report-item__text'>
                                        <h3>{report.title || 'Untitled Position'}</h3>
                                        <span className='report-meta'>Generated on {new Date(report.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    <span className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>Match Score: {report.matchScore}%</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Page Footer */}
            <footer className='page-footer'>
                <a href='#privacy'>Privacy Policy</a>
                <a href='#terms'>Terms of Service</a>
                <a href='#help'>Help Center</a>
            </footer>
        </div>
    )
}

export default Home
