# Fullstack Gen AI — AI-Powered Resume Builder

A full-stack Generative AI web application that helps users create a professional CV or resume from a self-description and a target job description. The user provides information about their background and the role they are applying for; the application uses Google Gemini to generate tailored resume content.

**Repository:** [hamzamaheer80-debug/fullstack-genAI](https://github.com/hamzamaheer80-debug/fullstack-genAI)  
**Live application:** [Fullstack Gen AI](https://fullstack-gen-ai-psi.vercel.app/)

> **Documentation accuracy note:** This README is based on the project description and the deployment information available for the repository. The source files containing the Express route handlers were not accessible during preparation. For that reason, this document does not guess endpoint names, HTTP methods, request bodies, or response formats. The API reference section explains the verified integration points and identifies the source files needed to document each endpoint exactly. Add the route table from the actual backend before treating it as a complete endpoint reference.

---

## Table of contents

- [Overview](#overview)
- [Core features](#core-features)
- [Application workflow](#application-workflow)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Running locally](#running-locally)
- [API integration and route documentation](#api-integration-and-route-documentation)
- [Authentication and security](#authentication-and-security)
- [AI resume generation](#ai-resume-generation)
- [PDF generation](#pdf-generation)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Author](#author)

## Overview

Fullstack Gen AI is designed to simplify the resume-writing process. Instead of starting from a blank page, a user provides two main inputs:

1. **Self-description:** information about the user's profile, education, experience, skills, achievements, and other relevant details.
2. **Job description:** the responsibilities, qualifications, and skills requested for the position the user is targeting.

The backend sends the relevant information to the configured Google Gemini model and returns AI-generated resume content to the frontend. The application also includes user authentication, a MongoDB database integration, and PDF-generation support.

The generated content should be reviewed and corrected by the user before being used in a job application. AI output can contain errors or unsupported claims; users should only retain information that is accurate.

## Core features

- **AI-assisted resume writing:** Generate resume content using a self-description and a target job description.
- **Job-focused content:** Use the supplied job description as context when generating the resume.
- **Full-stack application:** A React/Vite frontend communicates with a Node.js/Express backend.
- **Authentication:** JWT-based authentication is part of the backend stack.
- **Database integration:** MongoDB Atlas is used for database connectivity.
- **PDF support:** The backend uses Puppeteer for PDF-generation functionality.
- **Cloud deployment:** The deployment setup uses Vercel for the frontend and Railway for the backend.

## Application workflow

1. Open the web application.
2. Sign in or create an account if authentication is required by the current application flow.
3. Enter a self-description with accurate education, experience, skills, projects, and other relevant details.
4. Paste the job description for the role being targeted.
5. Submit the information to the backend.
6. The backend uses the configured Gemini model to generate resume content.
7. Review the generated content and correct any inaccurate or incomplete information.
8. Use the application's available PDF-generation/download flow to produce a resume document.

> The exact screen names, form fields, and navigation sequence depend on the current frontend implementation.

## Technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Frontend tooling | Vite | Local development and frontend build tooling |
| Backend | Node.js | JavaScript runtime |
| Backend framework | Express.js | HTTP server and API layer |
| Database | MongoDB Atlas | Cloud database |
| AI integration | Google Gemini API | AI-generated resume content |
| Authentication | JSON Web Token (JWT) | Authentication token mechanism |
| PDF generation | Puppeteer | Browser-based PDF generation |
| Frontend hosting | Vercel | Frontend deployment |
| Backend hosting | Railway | Backend deployment |

## Architecture

At a high level, the application follows this request flow:

```text
+-----------------------+
|      User / Browser   |
+-----------+-----------+
            |
            v
+-----------------------+
|   React + Vite UI     |
|  - Self-description   |
|  - Job description    |
|  - Generated resume   |
+-----------+-----------+
            | HTTP requests
            v
+-----------------------+
|  Node.js + Express    |
|  - API endpoints      |
|  - Authentication    |
|  - Resume generation  |
|  - PDF generation     |
+-----+------------+----+
      |            |
      v            v
+------------+  +----------------+
| MongoDB    |  | Google Gemini  |
| Atlas      |  | API            |
+------------+  +----------------+
```

The frontend's API origin is configured with `VITE_API_URL`. The backend uses `MONGO_URI` for database connectivity, `GOOGLE_GENAI_API_KEY` and `GEMINI_MODEL` for the Gemini integration, and `CLIENT_URL` for the frontend origin/configuration.

## Repository structure

The repository is organized into separate frontend and backend applications, with deployment instructions at the root:

```text
fullstack-genAI/
├── frontend/       # React + Vite client application
├── backend/        # Node.js + Express API
├── DEPLOY.md       # Deployment notes and configuration
└── README.md       # Project documentation
```

The exact internal file and route names should be read from the current repository tree. In particular, check the backend's route files and the Express application entry point for the authoritative API reference.

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (use a currently supported LTS release)
- npm (included with Node.js)
- A MongoDB Atlas account and database connection string
- A Google AI Studio / Gemini API key
- Git

You will also need the repository's environment variables configured. Do not commit `.env` files, database credentials, JWT secrets, or AI API keys to Git.

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/hamzamaheer80-debug/fullstack-genAI.git
cd fullstack-genAI
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

### 4. Configure environment variables

Create the backend `.env` file and set the variables described in [Environment variables](#environment-variables). Create the frontend `.env` file for the frontend API URL.

### 5. Start the applications

Run the development scripts defined in each package's `package.json`. In projects configured with the usual Vite and Node development scripts, the commands are commonly:

Backend terminal:

```bash
cd backend
npm run dev
```

Frontend terminal:

```bash
cd frontend
npm run dev
```

If a `dev` script is not present in a package, open that package's `package.json` and use the script actually defined there. The frontend terminal prints the local Vite URL; open that address in your browser.

## Environment variables

The deployment configuration identifies the following environment variables. Set the values in your local environment and in the corresponding hosting platform. The table describes each variable's purpose; use the exact required/optional status and defaults from the backend source and `DEPLOY.md` when configuring a particular deployment.

### Backend

| Variable | Purpose | Example value |
|---|---|---|
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://<user>:<password>@<cluster>/<database>` |
| `JWT_SECRET` | Secret used to sign/verify JWTs | A long, random, private string |
| `GOOGLE_GENAI_API_KEY` | API key for Google Gemini | `<your-gemini-api-key>` |
| `GEMINI_MODEL` | Gemini model identifier used by the application | `<model-name-configured-by-the-project>` |
| `CLIENT_URL` | Frontend origin used by backend configuration, commonly for CORS | `http://localhost:5173` |

### Frontend

| Variable | Purpose | Example value |
|---|---|---|
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:<backend-port>` |

Example backend `.env` file:

```env
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=replace_with_a_long_random_secret
GOOGLE_GENAI_API_KEY=replace_with_your_gemini_api_key
GEMINI_MODEL=replace_with_the_model_used_by_your_project
CLIENT_URL=http://localhost:5173
```

Example frontend `.env` file:

```env
VITE_API_URL=http://localhost:<backend-port>
```

Replace every placeholder with your own values. Do not put `JWT_SECRET`, `MONGO_URI`, or `GOOGLE_GENAI_API_KEY` in the frontend environment. Vite exposes variables prefixed with `VITE_` to browser-side code, so only public configuration such as the API base URL belongs there.

## Running locally

For local development, keep the frontend and backend running in separate terminal windows. Confirm that:

- MongoDB Atlas accepts the connection from the backend environment.
- The backend has a valid Gemini API key and model setting.
- `CLIENT_URL` matches the local frontend origin.
- `VITE_API_URL` points to the running backend.
- Any authentication token required by protected endpoints is handled by the frontend's existing authentication flow.

The exact backend port and available npm scripts are defined in the backend configuration files; do not assume a port if the project configuration specifies another value.

## API integration and route documentation

The application exposes its backend functionality through the Express API. The following integration points are identifiable from the deployment configuration:

| Integration | Configuration | What it connects |
|---|---|---|
| Frontend → backend | `VITE_API_URL` | The React client to the deployed/local API server |
| Backend → database | `MONGO_URI` | Express application to MongoDB Atlas |
| Backend → AI provider | `GOOGLE_GENAI_API_KEY`, `GEMINI_MODEL` | Resume-generation functionality to Google Gemini |
| Backend → frontend origin | `CLIENT_URL` | Frontend origin/configuration, including cross-origin access where configured |

### Exact endpoint reference

**The exact route paths, HTTP methods, middleware, request fields, response JSON, and status codes cannot be verified from the deployment configuration alone.** The repository's backend route source was not retrievable during preparation, so listing guessed paths such as `/api/auth/login` or `/api/resume/generate` as real endpoints would be misleading.

To complete this table from the actual source code, inspect:

1. The backend entry point (commonly `server.js`, `app.js`, or `index.js`) for `app.use(...)` route mounts.
2. The backend route modules for `router.get`, `router.post`, `router.put`, `router.patch`, and `router.delete` declarations.
3. The controller/service functions called by each route to identify required fields and response formats.
4. Authentication middleware to determine which routes require a JWT.

Document every route using this format:

| Method | Full route | Authentication | Purpose |
|---|---|---|---|
| `GET` / `POST` / etc. | `<copy exact mounted route from backend source>` | Public / JWT required | `<actual handler purpose>` |

For each route, add the following details from its implementation:

- **URL:** full path, including the router mount prefix.
- **Headers:** required content type and authentication header, if any.
- **Request body or parameters:** exact names, types, required fields, and validation rules.
- **Success response:** actual status code and JSON response shape.
- **Error responses:** actual status codes and error message format.
- **Middleware:** authentication, authorization, validation, upload, or rate-limiting middleware applied to the route.

Example documentation template (replace the placeholders with the real handler contract; this is not an implemented endpoint):

```http
POST <API_BASE_URL>/<EXACT_ROUTE_FROM_SOURCE>
Content-Type: application/json
Authorization: Bearer <JWT_IF_REQUIRED>
```

```json
{
  "<field_from_controller>": "<example_value>"
}
```

```json
{
  "<actual_response_property>": "<actual_response_value>"
}
```

Do not copy this template as a real endpoint. The exact route reference should be generated only after the backend route and controller files have been inspected.

### Testing API routes

Use the exact endpoint paths and request schemas from the backend source when testing with Postman or another HTTP client. For each endpoint, verify:

1. The expected HTTP method and URL.
2. Whether authentication is required.
3. The required headers and request payload.
4. The normal success response and status code.
5. Validation failures, missing/invalid tokens, and server errors.

Never put a real JWT, API key, password, or database connection string in screenshots, public issue reports, or committed example requests.

## Authentication and security

The backend stack includes JWT-based authentication. Keep the signing secret private, use HTTPS for deployed traffic, and ensure protected backend handlers validate tokens on the server rather than trusting frontend state.

Security recommendations:

- Keep secrets in environment variables or your hosting provider's secret manager.
- Never expose Gemini API keys or MongoDB credentials in frontend code.
- Validate and sanitize user-provided text before processing or storing it.
- Apply appropriate authorization checks before returning user-specific resume data.
- Avoid logging passwords, tokens, API keys, or full sensitive user submissions.
- Review AI-generated content for correctness before using it professionally.

The exact token payload, expiration, storage strategy, and middleware behavior are implementation-specific and should be documented from the authentication source files.

## AI resume generation

The application integrates with Google Gemini using `GOOGLE_GENAI_API_KEY` and `GEMINI_MODEL`.

At a conceptual level, the generation process is:

1. The user supplies a self-description.
2. The user supplies the target job description.
3. The frontend submits the information to the backend's resume-generation flow.
4. The backend constructs the model input and calls the configured Gemini model.
5. The generated content is returned to the client for review and use in the resume workflow.

Keep the Gemini API key on the server. Do not call Gemini directly from browser code using a secret key. The actual prompt format, model parameters, output schema, retry policy, and generation endpoint are defined by the backend implementation.

## PDF generation

Puppeteer is included in the backend deployment stack for PDF-generation functionality. Puppeteer runs a browser process to render a page or HTML content and produce a PDF. Deployment environments must support the browser dependencies required by the version/configuration used in the project.

For production deployments, follow the project's `DEPLOY.md` and ensure that the Railway service has the runtime/browser dependencies needed by Puppeteer. The exact PDF endpoint, page template, paper format, and download response should be documented from the backend's PDF route/controller implementation.

## Deployment

The deployment setup uses:

- **Vercel** for the React/Vite frontend.
- **Railway** for the Node.js/Express backend.
- **MongoDB Atlas** for the database.

See [`DEPLOY.md`](./DEPLOY.md) for the repository's deployment-specific procedure.

### Backend deployment checklist (Railway)

1. Create or select the Railway service for the backend directory.
2. Configure the backend environment variables: `MONGO_URI`, `JWT_SECRET`, `GOOGLE_GENAI_API_KEY`, `GEMINI_MODEL`, and `CLIENT_URL`.
3. Confirm the service's start command matches the backend `package.json` scripts.
4. Confirm the service listens on the port supplied by the hosting environment where required.
5. Verify database connectivity, Gemini API access, authentication, and PDF generation in the deployed environment.
6. Copy the public backend URL for the frontend configuration.

### Frontend deployment checklist (Vercel)

1. Import the repository into Vercel and select the frontend project/root directory.
2. Configure the build and output settings to match the frontend `package.json` and Vite configuration.
3. Set `VITE_API_URL` to the public backend API URL.
4. Deploy and verify that browser requests reach the backend.
5. Confirm the backend's `CLIENT_URL` matches the deployed frontend origin.

Do not commit environment files to the repository. Configure deployment secrets in Railway and Vercel project settings.

## Troubleshooting

| Problem | Things to check |
|---|---|
| Frontend cannot reach backend | Check `VITE_API_URL`, backend availability, CORS configuration, and `CLIENT_URL`. |
| MongoDB connection fails | Check `MONGO_URI`, database credentials, Atlas network access settings, and database availability. |
| Gemini request fails | Check `GOOGLE_GENAI_API_KEY`, `GEMINI_MODEL`, API quota/availability, and server logs. |
| Authentication fails | Check the login flow, JWT secret consistency, token expiration, and protected-route middleware. |
| PDF generation fails on Railway | Check Puppeteer/browser installation and runtime dependencies in the deployment setup. |
| Local command is unavailable | Inspect the relevant `package.json` and run a script that is actually defined there. |
| Browser reports a CORS error | Ensure the deployed/local frontend origin is allowed by the backend configuration. |

## Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Test the frontend and backend flows affected by the change.
5. Open a pull request describing the change and how it was tested.

Do not include private keys, credentials, real user data, or generated personal resumes in commits or pull requests.

## Author

**Hamza Akbar**  
GitHub: [@hamzamaheer80-debug](https://github.com/hamzamaheer80-debug)

---

Built as a full-stack Generative AI project for AI-assisted CV and resume creation.
