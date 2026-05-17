# AI Resume Builder (ResumeForge)

A full-stack web application to build professional resumes with live preview, multiple templates, AI-powered analysis, and PDF download.

## Features

- **User input form** — Personal details, education, skills, experience, internships, projects, certifications, achievements, and languages
- **Live preview** — Resume updates in real time as you type
- **4 templates** — Modern, Classic, Minimal, Creative
- **AI analysis** — OpenAI-powered suggestions, grammar checks, and resume score
- **PDF download** — Export your resume with one click
- **Responsive design** — Works on desktop, tablet, and mobile

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| AI | OpenAI API (gpt-4o-mini) |
| PDF | html2pdf.js |

## Quick Start

### Install everything (from project root)

```bash
cd resumebuild
npm run install:all
```

Copy `backend/.env.example` to `backend/.env` and add your OpenAI API key (optional).

### Run the app (easiest — one command)

From the **project root** (`resumebuild` folder):

```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000).

Open **http://localhost:3000** in your browser.

### Or run separately (two terminals)

**Terminal 1 — backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — frontend:**
```bash
cd frontend
npm run dev
```

## Usage

1. Fill in your resume details in the form sections.
2. Pick a template — the preview updates instantly.
3. Click **AI Resume Analysis** for feedback and improvements.
4. Click **Download Resume** to save a PDF.

## Project Structure

```
resumebuild/
├── backend/
│   ├── server.js
│   └── routes/analyze.js
├── frontend/
│   └── src/
│       ├── components/     # Form, preview, AI panel
│       ├── templates/      # Resume layouts
│       └── utils/          # State, PDF export
└── README.md
```

## API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Server status |
| `/api/analyze` | POST | AI resume analysis (`{ resume }`) |

## License

MIT
