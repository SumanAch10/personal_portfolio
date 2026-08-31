# Personal Portfolio
Live Demo: https://personal-portfolio-353304040127.us-central1.run.app
A full-stack personal portfolio website built with React + Vite (frontend) and Flask (backend).

## Stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router
**Backend:** Flask, Flask-CORS, python-dotenv, SQLite

## Project Structure

```
personal_portfolio/
├── client/                    # React frontend
│   ├── public/
│   │   └── Suman_Acharya_Resume.pdf
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/            # Button, Badge, SectionHeading
│   │   │   ├── sections/      # HeroSection, AboutSection, etc.
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── data/              # projects.json, skills.json, timeline.json
│   │   ├── hooks/             # useContactForm
│   │   ├── pages/             # Home.jsx
│   │   ├── utils/             # api.js
│   │   ├── styles/            # index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── server/                    # Flask backend
    ├── app/
    │   ├── routes/            # contact.py, health.py
    │   ├── __init__.py        # App factory
    │   └── database.py        # SQLite setup
    ├── data/                  # SQLite DB stored here (auto-created)
    ├── .env.example
    ├── requirements.txt
    └── run.py
```

## Setup

### Frontend

```bash
cd client
npm install
npm run dev
```

Runs at: http://localhost:5173

### Backend

```bash
cd server
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # Edit as needed
python run.py
```

Runs at: http://localhost:5000

## Customization

1. **Personal info** — Update name, headline, and bio in the section components under `src/components/sections/`
2. **Projects** — Edit `src/data/projects.json`
3. **Skills** — Edit `src/data/skills.json`
4. **Timeline** — Edit `src/data/timeline.json`
5. **Resume** — Drop the PDF into `client/public/` and point `RESUME_FILE` / `RESUME_DOWNLOAD_NAME` in `src/config/assets.js` at it
6. **Social links** — Update links in `Navbar.jsx`, `Footer.jsx`, and `ContactSection.jsx`

## Contact Form

Contact messages are stored in a SQLite database at `server/data/portfolio.db`.
To extend with email notifications, add SMTP config to `server/.env` and wire it into `server/app/routes/contact.py`.

## Deployment

### Google Cloud Run (single container)

The root `Dockerfile` builds the React app and serves it from Flask, so the API and
frontend ship as one same-origin service (`client/src/utils/api.js` already calls
relative `/api` paths).

```bash
gcloud run deploy personal-portfolio \
  --source . \
  --project personal-portfolio-260830-7532 \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars "DB_PATH=/tmp/portfolio.db,STATIC_DIR=/app/static"
```

Live: https://personal-portfolio-353304040127.us-central1.run.app

Note: `DB_PATH=/tmp/portfolio.db` means contact messages live only for the lifetime of
an instance — Cloud Run's filesystem is ephemeral. Move to Firestore or Cloud SQL if
submissions need to persist.

### Split deployment (Vercel + Python host)

- **Frontend:** Build with `npm run build`, deploy `/dist` to Vercel or Netlify
- **Backend:** Deploy to Railway, Render, or any Python host; set `CORS_ORIGIN` to your frontend URL
