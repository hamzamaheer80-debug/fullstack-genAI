const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require("cors");

const app = express()

app.use(express.json())
app.use(cookieParser())
// CLIENT_URL can hold one or more comma-separated frontend URLs (e.g. your Vercel link)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:4173").split(",").map(o => o.trim())

app.set("trust proxy", 1)
app.use(cors({
    origin: allowedOrigins,
    credentials: true 
}))
//require all the route here
 
const authRouter = require("./routes/auth.routes")

const interviewRouter = require("./routes/interview.routes")

//using all the routes here

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

module.exports = app
