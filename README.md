# Curate

**Curate** is a modern, secure developer portfolio management platform. It allows developers to showcase their projects, manage their tech stack, and secure their legacy with enterprise-grade audit logging.

Built with a focus on aesthetics and security, Curate features a stunning "Glassmorphism" UI inspired by macOS, powered by a robust Node.js backend.

## 🚀 Features

### 🌟 User Interface
- **MacOS-Inspired Design:** Beautiful glassmorphism effects, blur backgrounds, and 3D card interactions.
- **Responsive Layout:** Fully responsive using Tailwind CSS.

### 🔐 Security & Auth
- **Secure Authentication:** User registration and login using JWT (JSON Web Tokens) and bcrypt for password hashing.
- **HttpOnly Cookies:** Secure cookie storage to prevent XSS attacks.
- **Role-Based Access Control (RBAC):** Distinct dashboards and permissions for **Admins** and **Users**.

### 📂 Project Management
- **CRUD Operations:** Create, Read, Update, and Delete projects.
- **Soft Deletes:** Projects and users are flagged as deleted rather than permanently removed, allowing for data recovery.
- **Tech Stack Tracking:** Tag projects with specific technologies.

### 🛡️ Auditing
- **Comprehensive Audit Logs:** Tracks every critical action (Login, Register, Create/Edit/Delete Project).
- **Metadata:** Captures User ID, Action Type, IP Address, User Agent, and Timestamp for every event.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **Templating:** EJS (Embedded JavaScript)
- **Styling:** Tailwind CSS (via CDN)
- **Authentication:** JWT, Bcrypt, Cookie-Parser

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14+ recommended)
- MongoDB (Local or Atlas)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/curate.git
cd curate
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add the following variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/curate
JWT_SECRET=your_super_secret_jwt_key
```

> **Note:** Replace `your_super_secret_jwt_key` with a strong random string.

### 4. Run the Application
```bash
npm start
```

The server will start on `http://localhost:3000`.

## 📂 Project Structure

```
project25M/
├── src/
│   ├── controllers/    # Business logic (Auth, Projects, Admin)
│   ├── db/             # Database connection and Models
│   ├── middleware/     # Auth verification middleware
│   ├── routes/         # Express routes
│   └── app.js          # Express app configuration
├── views/              # EJS Templates (Login, Dashboard, Landing)
├── server.js           # Entry point
├── .env                # Environment variables (Ignored by Git)
├── .gitignore          # Git ignore rules
└── package.json        # Dependencies and scripts
```

