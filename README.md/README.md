# Researchoir 🎓
### Research + Reservoir · Built for Curious Minds

**Researchoir** is a research exploration and academic opportunity platform designed to help students discover their research interests, explore academic publications, connect with professors, and organize their journey towards research opportunities.

The platform brings essential research-related tools together in one workspace, helping students move from curiosity to meaningful academic contributions.

---

## 🚀 Project Overview

Finding the right research direction can be challenging, especially for undergraduate students who are just beginning their research journey.

Students often face difficulties in:
- Identifying suitable research areas.
- Exploring interdisciplinary research opportunities.
- Finding relevant research papers and publications.
- Discovering professors and research laboratories.
- Understanding their compatibility with research domains.
- Communicating with academic mentors.
- Tracking research applications and opportunities.

**Researchoir aims to simplify this journey** by providing a centralized platform for research discovery, academic exploration, and opportunity management.

---

## ✨ Key Features

### 1. Student Dashboard
A centralized dashboard that provides access to the research workspace and its major features.

### 2. Student Profile
Create and manage an academic profile containing educational details, university information, department, degree, and academic interests.

### 3. Research Discovery
Explore potential research directions and identify areas that align with academic interests.

### 4. Interdisciplinary Explorer
Discover connections between different academic disciplines and explore research opportunities across multiple fields.

### 5. Research Explorer
Explore academic research papers, publications, and research-related information.

### 6. Professor Discovery
Find professors, researchers, and academic institutions relevant to research interests.

### 7. Saved Researchers
Maintain a personal collection of researchers for future reference.

### 8. Research Compatibility
Explore the relationship between academic interests and potential research directions.

### 9. Outreach Copilot
Support students in preparing academic outreach and communication with professors and potential research mentors.

### 10. Application Tracker
Organize and monitor research applications and opportunities in one place.

### 11. Guest Mode
Visitors can explore the platform using a demonstration account without creating a registered account.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Programming Language | JavaScript |
| Styling | CSS3 |
| Backend | Python, FastAPI |
| Database and Authentication | Supabase |
| API Communication | REST API |
| Backend Deployment | Render |
| Frontend Deployment | Vercel |
| Version Control | Git and GitHub |

---

## 🏗️ Project Architecture

Researchoir follows a frontend-backend architecture.

```text
                  STUDENT / USER
                        |
                        v
              RESEARCHOIR FRONTEND
                  React + Vite
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
       Dashboard     Research      Student
                     Explorer      Profile
          |             |             |
          +-------------+-------------+
                        |
                        v
                  BACKEND API
                    FastAPI
                        |
              +---------+---------+
              |                   |
              v                   v
         Supabase             External /
       Authentication         Research APIs
         & Database           (as integrated)
```

---

## 📁 Project Structure

```text
Researchoir/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── FeaturePage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── StudentProfile.jsx
│   │   │
│   │   ├── data/
│   │   │   └── guestDemoData.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── supabase.js
│   │
│   ├── package.json
│   └── .env
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

*The structure above represents the main project organization; additional files and components may be present.*

---

## ⚙️ Installation and Setup

Follow these steps to run Researchoir locally.

### Prerequisites

Install the following software:

- [Node.js](https://nodejs.org/)
- [Python](https://www.python.org/)
- [Git](https://git-scm.com/)
- A [Supabase](https://supabase.com/) account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd Researchoir
```

### 2. Set Up the Frontend

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory and add your Supabase project credentials.

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the exact environment variable names expected by `src/supabase.js`.

**Important:** Never expose your Supabase secret or service-role key in frontend code or commit it to GitHub.

### 3. Start the Frontend

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 4. Set Up the Backend

Open another terminal and navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will generally be available at:

```text
http://127.0.0.1:8000
```

Explore the interactive API documentation at:

```text
http://127.0.0.1:8000/docs
```

---

## 🔐 Authentication and User Access

Researchoir supports two ways to access the platform:

**Registered User**
- Sign up and log in using the authentication system.
- Access the student profile and research workspace.
- Use account-based features.

**Guest User**
- Explore the platform without registering.
- Access demonstration profile information and sample data.
- Experience selected platform features in Guest Mode.

Supabase is used for authentication and database integration.

---

## ☁️ Deployment

The backend is deployed using Render.

**Backend URL:**

https://researchoir-backend.onrender.com

**Backend health check:**

https://researchoir-backend.onrender.com

The frontend can be deployed through Vercel by connecting the GitHub repository and configuring the required environment variables.

---

## 🔮 Future Scope

Researchoir can be extended with:

- More advanced research recommendation capabilities.
- Integration with academic publication databases.
- Improved research-paper search and filtering.
- Research-domain matching and personalized suggestions.
- Enhanced professor and laboratory discovery.
- Automated research opportunity notifications.
- Better application tracking and progress analytics.
- Expanded AI-assisted academic guidance.

---

## 🎯 Project Vision

Our vision is to make research exploration more accessible, organized, and approachable for students.

Researchoir aims to bridge the gap between students' curiosity and academic research opportunities by providing the tools needed to explore, connect, and grow.

**From curiosity to contribution.**

---

## 👨‍💻 Contributors

Developed as an academic technology project.

---

## 📄 License

This project is currently developed for educational and academic purposes. A formal open-source license can be added when the project is ready for public distribution.