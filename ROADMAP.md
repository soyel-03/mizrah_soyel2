# Soyel ❤️ Tamima — Engineering & Feature Roadmap (No MongoDB)

> *"Be intehaan, be intehaan... Yun pyaar kar, be intehaan."* — **Race 2**

A full-stack interactive website built with **HTML, CSS, JavaScript, React.js, Node.js, and Express.js** using clean local JSON file persistence (`backend/data/db.json`) — zero database installation needed.

---

## Architecture Overview

- **`frontend/`**: React.js + Vite application (`http://localhost:5173`)
  - Proxies `/api/*` requests directly to `http://localhost:5000`
  - Contains all 8 curated photos in `frontend/public/photos/`
  - Features live anniversary/birthday timers, Web Audio API Bollywood vinyl jukebox (*Be Intehaan*, *Tumhi Dekho Naa*, *Apnaa Mujhe Tu Lagaa*), enhanced human-written memories, 8-photo lightbox gallery, 7-question teasing flirt quiz, 3×3 sliding photo puzzle, love-cipher word scramble, dodge-button tease trap, deep pickup-line vault, joke corner, and shared love notes wall.
- **`backend/`**: Node.js + Express.js REST API (`http://localhost:5000`)
  - Clean file-backed persistence at `backend/data/db.json` (`backend/storage/store.js`)
  - Endpoints: `/api/health`, `/api/memories`, `/api/memories/:id/heart`, `/api/notes`, `/api/songs`, `/api/progress/quiz`, `/api/progress/puzzle`
- **`preview.html`**: Zero-build HTML/CSS/JS standalone mirror for offline opening.
