🎓 Student Management System (SMS) – Frontend

This repository contains the frontend application of the Student Management System (SMS) built using React + Vite.
It provides a clean, fast, and responsive user interface for managing student data and integrates with a Spring Boot backend via REST APIs.

📌 Project Overview

The Student Management System (SMS) frontend allows users to:

Authenticate and log in

Access dashboards based on roles (Admin / User)

Add, view, update, and delete student records

Interact with backend services securely

The application follows a component-based architecture and uses Context API for authentication state management.

🛠️ Tech Stack

React JS

Vite

JavaScript (ES6)

HTML5

CSS3

Axios

React Router DOM

Context API

✨ Features

🔐 Authentication using Context API

🧑‍💼 Admin Dashboard

👨‍🎓 User Dashboard

➕ Add student details

📄 View all students

✏️ Update student information

🗑️ Delete student records

🔁 Role-based routing

⚡ Fast development with Vite

📱 Responsive UI

📂 Frontend File Structure
frontend/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── assets/
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── AdminDashboard.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── Login.jsx
│   │   └── DashboardRouter.jsx
│   │
│   ├── routes/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── index.css
│
├── package.json
├── vite.config.js
└── README.md

🧠 Folder Description
🔹 api/

Handles all API communication with the backend.
Axios configuration and base URLs are centralized here.

🔹 context/

Manages global authentication state using React Context API.
Handles login, logout, and user session data.

🔹 pages/

Contains page-level components such as:

Login page

Admin dashboard

User dashboard

Role-based dashboard routing

Each file represents a complete screen.

🔹 routes/

Used for managing application routes and protected routing logic.

🔹 App.jsx

Root component that defines routing structure and layout.

🔹 main.jsx

Application entry point.
Wraps the app with BrowserRouter and AuthProvider.

🔗 Backend Integration

Backend: Spring Boot

Base URL: http://localhost:8080

Communication: REST APIs

HTTP Client: Axios

⚙️ Installation & Run
1️⃣ Install Dependencies
npm install

2️⃣ Start Development Server
npm run dev

3️⃣ Access Application
http://localhost:5173


Make sure the Spring Boot backend is running on port 8080.

🎯 Purpose of the Project

This project was developed to gain hands-on experience in full-stack development, focusing on:

React component architecture

Authentication using Context API

REST API integration

Role-based dashboards

Clean and scalable frontend structure
