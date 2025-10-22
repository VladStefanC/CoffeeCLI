# CoffeeCLI

CoffeeCLI is a full-stack interactive coffee recipe app built with FastAPI, React (Vite), and TailwindCSS, designed to feel like a terminal interface.
Users can register, log in (via cookies), browse and filter coffee recipes, and interact with the app through terminal-style commands.

Deployed on Render with a managed PostgreSQL database.

#  Tech Stack

# Backend
	•	FastAPI — async Python web framework
	•	SQLAlchemy (async) — ORM for database management
	•	FastAPI Users — authentication, registration, and user management
	•	JWT + Secure Cookies — for session persistence
	•	PostgreSQL — relational database (Render-hosted)
	•	Render — backend hosting (auto-deploys via GitHub)

#  Frontend
	•	React (TypeScript) with Vite
	•	TailwindCSS — styling & animations
	•	TanStack Router — modern React routing
	•	Axios — API communication with cookie support
	•	Render — static site hosting

⸻

#  Project Structure

CoffeeCLI/
│
├── api/                   # Backend
│   ├── main.py            # FastAPI app entrypoint
│   ├── database.py        # Async database setup
│   ├── models.py          # SQLAlchemy models (User, Recipe, Favorites)
│   ├── schemas.py         # Pydantic models
│   ├── crud.py            # Database operations
│   ├── users.py           # FastAPI Users config
│   └── ...               
│
├── frontend/              # React frontend (Vite + TypeScript)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Terminal.tsx        # Interactive CLI window
│   │   │   └── commands/           # Commands (login, register, recipes, etc.)
│   │   ├── routes/                 # TanStack Router routes
│   │   ├── api/                    # Axios instance
│   │   └── index.css               # Background animations, Tailwind config
│   └── vite.config.ts
│
├── .env                  # Environment variables (local dev)
├── requirements.txt      # Python dependencies
└── README.md

#  Environment Variables

Backend (.env)

DATABASE_URL=postgresql://<user>:<password>@<host>/<db_name>
SECRET=your_jwt_secret_key

# Features

#  Terminal Interface
	•	Interactive CLI-style UI
	•	Commands like:
    help       # show all available commands
    login      # authenticate user
    register   # create a new account
    recipes    # list, filter, and view recipes
    logout     # sign out and clear cookies
    clear      # clear terminal screen
    favorites  # show user based favorites recipes that they hand picked 

#  Authentication
	•	Register / Login via FastAPI Users
	•	Session managed via secure cookies (HTTP-only, SameSite=None)
	•	Auto-login persistence across refreshes
	•	Logout endpoint clears cookies properly

# Recipes
	•	List all recipes
	•	Filter by name, brew method, or time
	•	View step-by-step brewing instructions
	•	Mark recipes as favorites (user-specific)

# Future Plans
	•	Animated typewriter effect on prompt (guest → user@coffeecli)
	•	Add favorites command to show saved recipes
	•	Command auto-completion
	•	Better error messages (like a real terminal)
	•	Deployment CI/CD auto-updates from GitHub

# Author

Vlad Ștefan Ciorescu
☕ Full-Stack Developer (FastAPI + React)
🌍 Project Live: CoffeeCLI Frontend
🛠️ API: CoffeeCLI Backend

# Test it here : 

https://coffeecli-cdcp.onrender.com