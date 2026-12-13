# UNICORE — Smart University Platform

> Centralized academic platform for students at Benha University, Faculty of Computer science and Artificial Intelligence.

UNICORE brings essential university information together in one organized, user-friendly web application — instead of searching across multiple platforms and channels.

## 🎯 Problem
Students struggle to access academic information because it is distributed across different platforms:
- Lecture & section schedules
- Doctors' and TAs' information
- Examination dates
- Course information
- Campus locations
- University announcements

## ✨ Features

| Module | Description |
| :--- | :--- |
| Home Page | Landing page + navigation to services & auth |
| Authentication | Student Registration, Login, Staff Access, Forgot Password, Reset, Logout |
| Student Dashboard | Personalized welcome, student info, quick stats, today's schedule |
| My Schedule | Weekly timetable — lectures & sections |
| College Guide | Faculty buildings & campus locations |
| Doctors & TAs | Directory of academic staff |
| Exams | Examination schedules |
| Announcements | University announcements & academic updates |
| Courses | Course-related academic information |
| Staff Management | Admin reviews staff registration requests (Approve / Reject) |

## 🛠️ Tech Stack

Frontend (Original Implementation)
- HTML5 — Structure
- CSS3 — Styling & Layouts
- JavaScript — Interactive functionality

Backend
- Latest README Architecture: Python + Flask + SQLite
- Earlier Implementation: Supabase Authentication + Supabase Database (PostgreSQL) + Supabase JS Client

> ⚠️ Verify the exact backend configuration against the final submitted source code.

Tools
- Visual Studio Code
- Git & GitHub
- Browser Developer Tools
- Supabase Dashboard (earlier stage)

## 🗄️ Database Structure

### Supabase / Earlier Design
- student_accounts — Full Name, Email, Student ID, Faculty, Academic Year
- staff — Staff information
- schedules — Lecture & section schedules
- exams — Examination information
- courses — Course details
- campus_locations — Campus & building info
- announcements — University announcements

> These tables describe the earlier Supabase design. Do not treat them automatically as the confirmed schema of the latest SQLite implementation.

## 🎨 Design System
- Primary Color: #123B70
- Secondary Color: #2878D0
- Background: White
- Font: Poppins
- Nav Bar: White, Dark Blue active item
- Avatar: Light Blue
- Layout: No sidebar, Minimal cards, Consistent spacing

## 🚀 How to Run (Flask + SQLite)

# 1. Clone the repository
git clone <your-repo-url>
cd UNICORE

# 2. Install dependencies
pip install flask

# 3. Run the app
python app.py

# 4. Open in browser
http://127.0.0.1:5000
> Do not open individual HTML files manually — run via the backend server.

## 📁 Project Structure (Intended)

UNICORE/
├── templates/          # HTML pages (Home, Dashboard, Schedule, ...)
├── static/
│   ├── css/            # CSS files
│   ├── js/             # JavaScript files
│   └── images/         # Assets & images
├── app.py              # Flask backend
├── database.db         # SQLite database
├── README.md
└── docs/               # Project documentation
## 👥 Team — 5 Members

| Member | Responsibilities |
| :--- | :--- |
| Rawda Eslam — Team Leader | Home Page, Student Dashboard, Supabase Backend Setup (earlier), Forgot Password, Create New Password, Coordination & Integration |
| Mariam Nasser | My Schedule Module |
| Rawan Ahmed | Doctors & TAs Module |
| Basant Hamdy | College Guide Module |
| Khalid Elnagar | Exams & Announcements Modules |

## 🧪 Testing
- Functional: Registration, Login, Navigation, Dashboard, Schedule, Exams, Announcements, Password Recovery, Logout
- Database: Insert, Retrieve, Update, Delete, Connectivity
- Interface: Layout, Navigation, Responsive, Form Validation
- Integration: Frontend ↔ Backend, Auth, DB Operations
- ## 🔮 Future Enhancements
- University AI Assistant
- Advanced personalization
- Improved academic notifications
- Enhanced staff management
- Academic progress tracking
- Improved mobile experience

## 📦 Delivery Package
- Complete source code
- HTML / CSS / JS files
- Backend implementation
- Database configuration
- Assets & images
- README + Project Documentation
- Testing Documentation
- Presentation materials

---
Benha University — Faculty of Computer Science and Artificial Intelligence
