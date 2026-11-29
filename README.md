# UNICORE Full Stack (Student Project)

This project keeps the original HTML/CSS/JavaScript pages and adds a Python Flask backend with a SQLite database.

## Requirements
- Python 3.9+
- VS Code (optional)

## Run it
1. Extract this folder.
2. Open the project folder in VS Code.
3. Open a terminal in the project folder.
4. Install Flask: `python -m pip install -r backend/requirements.txt`
5. Start the server: `python backend/app.py`
6. Open `http://127.0.0.1:5000` in your browser. Do not open the HTML files directly or use Live Server for this full-stack version.

The database file is created automatically at `database/unicore.db` the first time the app starts.

## Included backend features
- Signup with server-side validation and hashed passwords
- Login using stored accounts
- Logout and session
- Student profile endpoint
- Schedule endpoint
- Campus directory endpoint with search/category filtering
- Announcements endpoint with search/category filtering

## Demo content note
Schedule, campus places, and announcements are sample content. Update them to match the real faculty information before presenting the project.

## API routes
- `GET /api/health`
- `POST /api/signup`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/me`
- `GET /api/schedule?day=Monday`
- `GET /api/guide?q=library&category=study`
- `GET /api/announcements?q=exam&category=academic`

This is a learning/demo project. Before deployment, use a private secret key, add CSRF protection, configure HTTPS, and apply stricter authorization rules.
