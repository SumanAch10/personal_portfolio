# Personal Portfolio
Live Demo: https://personal-portfolio-qh5drfxpq-contactsumanacharya-9782s-projects.vercel.app/
A full-stack personal portfolio website built with React + Vite (frontend) and Flask (backend).

## Stack

**Frontend:** React 18, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router
**Backend:** Flask, Flask-CORS, python-dotenv, SQLite

## Project Structure

```
personal_portfolio/
├── client/                    # React frontend
│   ├── public/
│   │   └── resume.pdf         # Place your resume PDF here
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
5. **Resume** — Drop your `resume.pdf` into `client/public/`
6. **Social links** — Update links in `Navbar.jsx`, `Footer.jsx`, and `ContactSection.jsx`

## Contact Form

Contact messages are stored in a SQLite database at `server/data/portfolio.db`.
To extend with email notifications, add SMTP config to `server/.env` and wire it into `server/app/routes/contact.py`.

## Deployment

- **Frontend:** Build with `npm run build`, deploy `/dist` to Vercel or Netlify
- **Backend:** Deploy to Railway, Render, or any Python host; set `CORS_ORIGIN` to your frontend URL
