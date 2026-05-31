# 💼 Job Application Tracker Portal

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application that helps users track and manage job applications efficiently.

---

## 📌 Project Overview

The Job Application Tracker Portal allows job seekers to:

- Track job applications
- Monitor application status
- Record interview schedules
- Search and filter applications
- Manage job opportunities from a single dashboard

This project demonstrates full-stack development skills including frontend development, backend APIs, database management, authentication, and CRUD operations.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Logout Functionality

### Job Management
- Add Job Applications
- View Applications
- Delete Applications
- Track Status

### Status Tracking
- Applied
- Interview
- Offer
- Rejected

### Dashboard
- Total Applications Count
- Interview Count
- Offer Count
- Rejected Count

### Search & Filter
- Search by Company Name
- Search by Role
- Filter by Status

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcryptjs

### Development Tools
- Nodemon
- Git
- GitHub

---

## 📂 Project Structure

```text
Job-Application-Tracker-Portal/
│
├── client/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   │
│   │   ├── api.js
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── middleware/
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── JobApplication.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── jobRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/Job-Application-Tracker-Portal.git
```

```bash
cd Job-Application-Tracker-Portal
```

---

## Backend Setup

### Navigate to Server Folder

```bash
cd server
```

### Install Dependencies

```bash
npm install
```

### Create .env File

```env
MONGO_URI=mongodb://localhost:27017/job_tracker
JWT_SECRET=secret123
PORT=5000
```

### Start Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

---

## Frontend Setup

### Navigate to Client Folder

```bash
cd client
```

### Install Dependencies

```bash
npm install
```

### Start Frontend

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

---

## 🗄️ Database Schema

### User Collection

```js
{
  name: String,
  email: String,
  password: String
}
```

### Job Application Collection

```js
{
  companyName: String,
  role: String,
  status: String,
  interviewDate: String
}
```

---

## 🔌 API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/register
```

Request:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

---

#### Login User

```http
POST /api/auth/login
```

Request:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

---

### Jobs

#### Get All Jobs

```http
GET /api/jobs
```

---

#### Create Job

```http
POST /api/jobs
```

Request:

```json
{
  "companyName": "Microsoft",
  "role": "Software Engineer",
  "status": "Applied"
}
```

---

#### Delete Job

```http
DELETE /api/jobs/:id
```

---

## 🔄 Application Workflow

```text
Register
   ↓
Login
   ↓
Dashboard
   ↓
Add Job Application
   ↓
Track Status
   ↓
Search / Filter
   ↓
Manage Opportunities
```

---
### Authentication

- Register Page
- Login Page

### Dashboard

- Dashboard Overview
- Add Job Form
- Search Feature
- Filter Feature

### Database

- MongoDB Collections
- Job Records

### API Testing

- Postman Register API
- Postman Login API
- Postman Job API

### GitHub

- Repository Homepage

---

## 🎯 Learning Outcomes

Through this project I learned:

- MERN Stack Development
- REST API Development
- MongoDB Database Design
- JWT Authentication
- CRUD Operations
- Frontend and Backend Integration
- State Management in React
- Git and GitHub Workflow

---

## 🔮 Future Enhancements

- Edit Job Applications
- Application Deadlines
- Resume Upload
- Email Notifications
- Charts and Analytics
- Dark Mode
- Admin Dashboard
- Recruiter Portal
- Placement Cell Dashboard

---

## 👨‍💻 Author

**Sumedha N**

Full Stack Development Project

---

