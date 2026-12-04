# Deploy: Backend on Railway + Frontend on Vercel

## 0. Before you start
- Accounts: github.com, railway.com, vercel.com (sign up with GitHub)
- MongoDB Atlas -> Network Access -> Add IP Address -> Allow access from anywhere (0.0.0.0/0)
- Install Git for Windows (git-scm.com) if `git --version` does not work

## 1. Upload to GitHub
Create an EMPTY repo on github.com (no README), e.g. genai-interview. Then in a terminal:

    cd C:\Users\Testing_Taha_2.0\Desktop\genAI-full-stack
    git init
    git add .
    git status            # .env files must NOT be in this list
    git commit -m "first deploy"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/genai-interview.git
    git push -u origin main

## 2. Backend on Railway
1. railway.com -> New Project -> Deploy from GitHub repo -> select the repo
2. Click the service -> Settings -> Source -> Root Directory: backend
   (Railway finds backend/Dockerfile and builds it; Chromium for the PDF is inside it)
3. Variables tab -> add:
   MONGO_URI, JWT_SECRET, GOOGLE_GENAI_API_KEY, GEMINI_MODEL  (copy from backend/.env)
   NODE_ENV=production
   CLIENT_URL=http://localhost:4173   (change in step 4)
   Do NOT add PORT (Railway sets it). Do NOT add PUPPETEER_CACHE_DIR (not needed with Docker).
4. Settings -> Networking -> Generate Domain -> e.g. https://genai-backend-production.up.railway.app
5. Deployments -> View logs -> you should see "server is running" and "connected to DB"

## 3. Frontend on Vercel
1. Edit frontend/vercel.json and put YOUR Railway link:

    {
      "rewrites": [
        { "source": "/api/(.*)", "destination": "https://YOUR-APP.up.railway.app/api/$1" },
        { "source": "/(.*)", "destination": "/index.html" }
      ]
    }

2. Push it:

    git add .
    git commit -m "vercel api proxy"
    git push

3. vercel.com -> Add New -> Project -> Import the repo
   Root Directory: frontend   (Framework: Vite is auto-detected)
   Deploy -> you get e.g. https://genai-interview.vercel.app
4. Vercel -> Settings -> Environment Variables:
   VITE_API_URL = https://genai-interview.vercel.app   (your VERCEL link, not Railway)
   Deployments -> ... -> Redeploy

## 4. Connect them
Railway -> Variables -> CLIENT_URL = https://genai-interview.vercel.app (no / at the end)
Railway redeploys by itself.

## 5. Test the live site
Register, login, generate a report, open the questions, download the resume PDF, logout.

## Updating later
    git add .
    git commit -m "my change"
    git push
Railway and Vercel redeploy automatically.
