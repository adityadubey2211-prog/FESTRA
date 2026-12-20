# The Crisis Manager

A responsive festival-operations demo with a React frontend and a FastAPI/SQLite backend. Explore the festival overview, switch between sample crisis scenarios, and save simulation selections to a local database.

> **Demo notice:** Festival metrics and response plans are sample content. Recording a simulation stores the selected scenario and timestamp; it does not run a real crisis-response engine or provide live operational data.

## Features

- Responsive landing page with mobile navigation
- Rotating festival showcase with manually selectable slides
- Animated festival statistics
- Planning, monitoring, and response overview
- Crisis scenarios served by the API with affected areas, response actions, and impact metrics
- SQLite-backed simulation history
- FastAPI health check and interactive API documentation
- Reduced-motion support and keyboard-accessible navigation

## Tech stack

- React 18 and Vite 6
- FastAPI and Python
- SQLite
- Framer Motion and Lucide React
- Plain CSS

## Requirements

- Node.js 18 or newer and npm
- Python 3.10 or newer and pip

## Getting started

Install the frontend dependencies:

```bash
npm install
```

Create and activate a virtual environment, then install backend dependencies:

```powershell
# Windows PowerShell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

```bash
# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Start the API and frontend in separate terminals from the project root:

```bash
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

```bash
npm run dev
```

Open the frontend URL printed by Vite (usually `http://localhost:5173`). Vite proxies `/api` requests to FastAPI. Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

The SQLite database is created and seeded automatically on the first API startup at `backend/festra.db`. Set `FESTRA_DATABASE_PATH` before starting the API to use a different database file.

## Available frontend scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the frontend development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API availability |
| `GET` | `/api/scenarios` | List crisis scenarios |
| `POST` | `/api/simulations` | Record a selection; JSON body: `{"scenario_id":"speaker-cancelled"}` |
| `GET` | `/api/simulations?limit=5` | List recent simulations (limit 1–50) |

## Project structure

```text
src/
  components/       Page sections and their styles
  data/
    festivalData.js Festival slides, metrics, and process steps
  lib/
    api.js          Frontend API requests
  App.jsx           Page composition
  index.css         Global styles and design tokens
  main.jsx          React application entry point
backend/
  main.py           FastAPI endpoints and SQLite persistence
  seed_data.py      Initial crisis scenario data
  test_main.py      Backend API tests
index.html          HTML shell and page metadata
requirements.txt    Python dependencies
vite.config.js      Vite configuration and API proxy
```

## Customize the demo

Update `src/data/festivalData.js` to change the hero slides, festival statistics, or process steps. Initial crisis scenarios are defined in `backend/seed_data.py` and inserted into SQLite at startup; an existing database keeps its saved scenario records. Page sections are in `src/components/`, and global colors, typography, and shared layout styles are in `src/index.css`.

The showcase photos and web fonts are loaded from external services, so an internet connection is needed to display them.

## Tests

Run backend API tests with:

```bash
# Windows
py -m unittest discover -s backend -v

# macOS / Linux
python -m unittest discover -s backend -v
```

## Production build

Run `npm run build`, then deploy `dist/` as a static frontend. To keep the API-backed simulator working in production, also deploy the FastAPI service and SQLite database, and configure the hosting server to proxy `/api` to FastAPI. Vite's development proxy only applies locally. If hosting the frontend under a URL subpath, configure Vite's `base` option in `vite.config.js` before building.
