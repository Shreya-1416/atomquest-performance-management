# AtomQuest Performance Management System

## Live Deployment

### Frontend

[https://atomquest-performance-management-9g3nxor7k.vercel.app/](https://atomquest-performance-management-9g3nxor7k.vercel.app/)

### Backend

[https://atomquest-performance-management.onrender.com](https://atomquest-performance-management.onrender.com)

---

# Project Overview

AtomQuest is a full-stack MERN-based Enterprise Performance Management Portal designed to streamline employee goal tracking, quarterly performance reviews, manager approvals, and administrative monitoring.

The platform provides a role-based workflow system for Employees, Managers, and Admins, enabling structured KPI management and performance evaluation within an organization.

---

# Features

## Authentication & Authorization

* Secure Login System
* Role-Based Access Control
* Employee Dashboard
* Manager Dashboard
* Admin Dashboard

---

## Employee Module

Employees can:

* Create Goals
* View Goals
* Perform Quarterly Check-ins
* Update Actual Achievements
* Track Goal Progress
* View Goal Approval Status
* View Locked Goal State

---

## Manager Module

Managers can:

* Review Employee Goals
* Approve Goals
* Lock Approved Goals
* Monitor Employee Progress
* Access Goal Review Dashboard

---

## Admin Module

Admins can:

* Monitor System Activity
* View All Users
* Monitor All Goals
* Unlock Goals
* Access Analytics Dashboard
* Monitor Goal Approval Workflow

---

# Analytics Dashboard

The system includes an analytics section providing:

* Goal Monitoring
* Performance Insights
* Approval Workflow Tracking
* System Monitoring
* Operational Status Overview

---

# Tech Stack

## Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

## Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

---

# Folder Structure

```bash
AtomQuest-Hackathon/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── package.json
│
└── README.md
```

---

# Demo Credentials

## Admin

Email:

```bash
admin1@gmail.com
```

Password:

```bash
123456
```

---

## Manager

Email:

```bash
manager1@gmail.com
```

Password:

```bash
123456
```

---

## Employee

Email:

```bash
employee1@gmail.com
```

Password:

```bash
123456
```

---

# Local Setup

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/atomquest-performance-management.git
```

---

## Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## Install Backend Dependencies

```bash
cd backend
npm install
```

---

# Environment Variables

## Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## Backend (.env)

```env
MONGO_URI=YOUR_MONGODB_URI
JWT_SECRET=YOUR_SECRET_KEY
PORT=5000
```

---

# Run Frontend

```bash
cd frontend
npm run dev
```

---

# Run Backend

```bash
cd backend
npm start
```

---

# Future Enhancements

* JWT Route Protection Middleware
* Real-Time Notifications
* Advanced Analytics Charts
* Goal Search & Filtering
* Pagination
* Export Reports
* Email Notifications
* Dark/Light Theme Toggle
* Team-Based Reporting

---

# Project Highlights

* Full MERN Stack Application
* Enterprise Workflow Architecture
* Role-Based Access System
* Cloud Deployment
* Responsive UI Design
* MongoDB Atlas Integration
* Production Deployment Workflow
* REST API Architecture

---

# Author

Shreya Gupta

---

# License

This project is created for educational and hackathon purposes.
