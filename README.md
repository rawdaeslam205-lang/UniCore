================================================================
UNICORE - Your Personalized University Experience
================================================================
University: Benha University
Faculty: Faculty of Computers and Artificial Intelligence
Project Type: University Web Application
Team Name: UNICORE
Team Leader: Rawda Eslam

================================================================
1. PROJECT DESCRIPTION
================================================================
UNICORE is a university web platform designed to make students'
academic lives easier by collecting important university information
and services in one centralized system.

The platform helps students access their academic schedules, find
doctors and teaching assistants, explore faculty locations, check
examination information, and receive university announcements.
It also provides authentication features, student dashboards, and
an administrative dashboard.

Main goal: save students time, organize university information,
improve accessibility, and provide a better digital university
experience.

================================================================
2. PROBLEM STATEMENT
================================================================
University students often struggle to find important academic
information because it is distributed across different platforms,
documents, large tables, and announcements.

Students may have difficulty finding:
- Lecture and section schedules
- Doctors and teaching assistants
- Classroom and faculty locations
- Examination schedules
- Important announcements
- Academic information

UNICORE addresses these problems by providing a centralized and
organized platform.

================================================================
3. PROJECT OBJECTIVES
================================================================
- Centralize university information.
- Make academic schedules easier to access.
- Help students find doctors and teaching assistants.
- Provide an interactive college guide.
- Display examination schedules.
- Publish important announcements.
- Provide secure user authentication.
- Allow users to recover forgotten passwords.
- Provide administrative functionality.
- Connect the frontend with a real backend and database using Supabase.

================================================================
4. PROJECT PAGES AND FUNCTIONALITY
================================================================
A. Home Page
   The main landing page introducing UNICORE and providing
   navigation to the platform's main sections.

B. Dashboard
   Provides students with access to the main university services
   and academic information.

C. Login Page
   Allows existing users to authenticate using their email and password.

D. Sign Up Page
   Allows new users to create accounts.

E. Reset Password Page
   Allows users who forget their passwords to request a
   password-reset email.

F. Create Password Page
   Allows users to create a new password through the Supabase
   password-recovery process.

G. Admin Dashboard
   Provides administrators with access to administrative functionality
   and staff registration requests.

H. Doctors & TAs Page
   Displays information about university doctors and teaching assistants.

I. College Guide Page
   Helps students identify and locate different places and facilities
   inside the faculty.

J. Schedule Page
   Displays academic schedules, including:
   - Course name
   - Course code
   - Doctor or teaching assistant
   - Day
   - Start time
   - End time
   - Classroom
   - Lecture or section type

K. Exams Page
   Displays examination-related information to help students prepare
   and organize their academic activities.

L. Announcements Page
   Displays important university announcements and updates.

================================================================
5. TECHNOLOGIES USED
================================================================
HTML5:
  Structure of the web pages in the original implementation.
  CSS3:
  Styling, layouts, colors, animations, and responsive design.

JavaScript:
  Frontend interactions, functionality, and database communication.

React:
  Component-based frontend development in the converted version.

Vite:
  React development environment and build tool.

Supabase:
  Backend services and database integration.

Supabase Authentication:
  User registration, login, sessions, and password recovery.

Git and GitHub:
  Version control and project collaboration.

IMPORTANT:
The project has two versions:
- Original version: HTML / CSS / JavaScript
- Converted version: React + Vite
This README does not claim that all pages were completely rewritten
as JSX components unless verified. The original files are kept as
reference.

================================================================
6. BACKEND AND DATABASE - SUPABASE
================================================================
UNICORE uses Supabase as its backend and database service.

Supabase project configuration:
- Supabase URL
- Publishable anon key (safe for frontend)

Supabase client initialization:
- The frontend initializes the Supabase client with URL + anon key.
- The client is used for authentication and database queries.

Frontend-to-backend communication:
- Frontend -> Supabase client -> Supabase Auth / Database
- Supabase checks authentication and Row Level Security (RLS)
- Supabase returns records -> Frontend displays them as cards / tables

Database tables used in the project (as named in the project):
- schedules
- courses
- staff
- campus_locations
- exams
- announcements
- staff_requests

How pages retrieve data:
- Schedule Page: retrieves schedule records and connects them with
  course and staff information.
- Doctors & TAs Page: retrieves staff information.
- College Guide Page: retrieves campus location information.
- Exams Page: retrieves exam records.
- Announcements Page: retrieves announcement records.
- Admin Dashboard: handles staff registration requests.

Note: Do not assume database columns that are not verified in the
actual Supabase tables. Check the real schema before final submission.

Row Level Security (RLS):
- RLS controls who can read / write each table.
- Students can read public academic data.
- Sensitive operations are restricted to authorized users.

Admin permissions:
- Admin Dashboard requires admin authentication and authorization.

================================================================
7. AUTHENTICATION SYSTEM
================================================================
1. User Registration:
   User creates an account with email and password via Supabase Auth.

2. User Login:
   Supabase verifies credentials and creates a session.

3. Session Management:
   Session is stored and checked to protect pages.
   If no session, user is redirected to Login.

4. Logout:
   Session is cleared and user returns to Login.

5. Forgot Password:
   User enters email on Reset Password Page.
   Supabase sends a password-recovery email.

6. Redirect:
   Email link redirects user to Create Password Page.
   Redirect URL uses window.location.origin so it works on both
   localhost and live link.

7. Updating Password:
   User creates a new password on Create Password Page.
   Password is updated through Supabase Auth.

8. Admin Authentication:
   Admin login is checked, and admin pages require authorization.

================================================================
8. TEAM MEMBERS AND CONTRIBUTIONS
================================================================
Team Name: UNICORE
Team Leader: Rawda Eslam

----------------------------------------------------------------
| Member          | Responsibilities                          |
----------------------------------------------------------------
| Rawda Eslam     | Home Page, Dashboard, Login Page,         |
| Team Leader     | Sign Up Page, Reset Password Page,        |
|                 | Create Password Page, Admin Dashboard,    |
|                 | Connecting backend with Supabase,         |
|                 | Connecting database, Implementing         |
|                 | Supabase Authentication, Coordinating     |
|                 | main functionality and integration.       |
----------------------------------------------------------------
| Rawan Ahmed     | Doctors & TAs Page, Displaying doctors'   |
|                 | and teaching assistants' information.     |
----------------------------------------------------------------
| Mariem Nasser   | Schedule Page, displaying academic       |
|                 | schedules and related course information. |
----------------------------------------------------------------
| Bassant Hamdy   | College Guide Page, helping students      |
|                 | identify and locate facilities inside     |
|                 | the faculty.                              |
----------------------------------------------------------------
| Khalid Elnagar  | Developed the Exams Page to display examination information and help students organize their exam schedules. |
| | Developed the Announcements Page to display important university news, updates, and notifications. |
----------------------------------------------------------------

================================================================
9. SYSTEM WORKFLOW
================================================================
1. User opens Home Page.
2. User navigates to Login / Sign Up or services.
3. User logs in -> Dashboard.
4. Dashboard -> Schedule / Exams / Doctors / Guide / Announcements.
5. Frontend pages communicate with Supabase.
6. Supabase returns data -> Frontend displays it.
7. Admin logs in -> Admin Dashboard -> staff requests.

Architecture:
User -> React Frontend -> Supabase Authentication / Supabase Database
-> Retrieved Data -> User Interface

Original version uses HTML/CSS/JS Frontend instead of React,
with the same Supabase flow.

================================================================
10. HOW TO RUN
================================================================
--- Original Version (HTML / CSS / JS) ---
1. Open project with a local server (VS Code Live Server).
2. Make sure Supabase client file has correct URL + anon key.
3. Open Home / Login page from local server.
4. Make sure Supabase Redirect URLs include localhost.

--- React Version (React + Vite) ---
1. npm install
2. Create .env file with:
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_publishable_key
3. npm run dev
4. Open http://localhost:5173
5. For production: npm run build

--- Supabase Setup ---
1. Create Supabase project.
2. Enable Email Auth.
3. Create tables: schedules, courses, staff, campus_locations,
   exams, announcements, staff_requests.
4. Enable RLS and add policies.
5. In Authentication > URL Configuration:
   Site URL = your live URL
   Redirect URLs =
     http://localhost:5173/create-password
     https://your-live-url/create-password
     (and for original: .../Pages/createpass.html)

================================================================
11. SECURITY
================================================================
- Authentication via Supabase Auth.
- Passwords are protected by Supabase, never stored in frontend code.
- Supabase security + RLS policies protect tables.
- Admin authorization is required for admin pages.
- Credentials: use publishable anon key only in frontend.
- NEVER expose service-role key in frontend code.
  Service-role key bypasses RLS and must stay secret / server-only.

================================================================
12. TESTING - SUMMARY
================================================================
Tested areas:
- Registration, Login, Logout
- Password recovery, Password updating
- Dashboard navigation
- Doctors & TAs data retrieval
- College Guide functionality
- Schedule data retrieval
- Exams information
- Announcements
- Admin dashboard functionality
- Database connectivity
- Responsive design

Status: Pending Verification where testing evidence (screenshots /
logs) is not yet attached. Do not mark as Passed without evidence.
================================================================
13. CHALLENGES AND SOLUTIONS
================================================================
- Connecting multiple frontend pages to one backend.
- Integrating Supabase Authentication.
- Retrieving related database records (schedule + course + staff).
- Organizing university information.
- Managing navigation between pages.
- Maintaining consistent CSS and interface design.
- Handling password recovery and email redirects.
- Coordinating development across team members.

Note: Do not claim an unverified issue has been solved. Keep
challenges realistic and solutions based on actual fixes.

================================================================
14. FUTURE ENHANCEMENTS (Suggestions, Not Existing Features)
================================================================
- Mobile application
- Push notifications
- Improved admin management
- More advanced search and filtering
- Additional faculties and universities
- AI-powered student assistant
- Personalized student recommendations
- More academic services

These are future suggestions, not current features.

================================================================
15. CONCLUSION
================================================================
UNICORE aims to improve students' university experience by
centralizing academic information and making university services
more accessible.

By collecting schedules, doctors and teaching assistants, college
locations, exams and announcements in one platform, with secure
authentication and a real Supabase backend, UNICORE provides a
better digital university experience and a strong foundation for
future enhancements.

================================================================
END OF README
===========================================
