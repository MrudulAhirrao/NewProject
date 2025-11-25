# 🚀 User Management System

![Status](https://img.shields.io/badge/Status-Completed-success)
![Stack](https://img.shields.io/badge/Fullstack-Vue%20%2B%20Node-blue)
![License](https://img.shields.io/badge/License-MIT-green)

A full-stack web application designed to fetch, manage, and edit user data. The system consumes data from a public API, stores it in a MySQL database, and serves it via a REST API to a Vue.js frontend.

---

## 🛠 Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend** | Vue 3 | Composition API |
| **UI Framework** | Vuetify 3 | Material Design Components |
| **Backend** | Node.js + Express | REST API Server |
| **Database** | MySQL 8.0 | Dockerized Container |
| **ORM** | Sequelize | Schema & Data Management |
| **DevOps** | Docker Compose | Container Orchestration |

---

## ✨ Features

### 🔹 Backend (Node.js & MySQL)
- **External Data Fetching:** Retrives 1,000 user records from `randomuser.me` API.
- **Data Persistence:** Stores formatted user data (Name, Email, City, UUID) in MySQL.
- **RESTful API:** Provides endpoints to List, Create (Fetch), and Update users.
- **Bulk Operations:** Efficiently handles large data inserts using Sequelize `bulkCreate`.

### 🔹 Frontend (Vue.js & Vuetify)
- **Interactive Data Table:** Displays users with pagination (25 rows/page).
- **Real-time Search:** Filters results by Name, Email, or City instantly.
- **Edit Capability:** Modal dialog to update user details.
- **Responsive Design:** Optimized for mobile and desktop views using Vuetify grid.

---

## 📂 Project Structure

```bash
├── client/                 # Frontend (Vue.js + Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── App.vue        # Main Application Logic
│   │   └── main.js        # Entry point & Vuetify config
│   ├── vite.config.js     # Proxy configuration
│   └── package.json
│
├── server/                 # Backend (Node.js + Express)
│   ├── server.js          # API Routes & DB Models
│   └── package.json
│
├── docker-compose.yml      # Database configuration
└── README.md              # Project Documentation

## How to Run

### 1. Start the Database
Run the MySQL container using Docker:
```bash
docker-compose up -d

#2. Start the Backend
Navigate to the server folder and run:
cd server
npm install
node server.js

The server runs on port 3000.
#3. Start the Frontend
Open a new terminal, navigate to the client folder:
cd client
npm install
npm run dev

The client runs on port 5173.
#API Endpoints
 * POST /api/users/fetch - Fetch external data and seed DB.
 * GET /api/users - Get all users.
 * PUT /api/users/:uuid - Update user details.
#Project Structure
 * client/: Frontend Vue.js application.
 * server/: Backend Node.js application.
 * docker-compose.yml: Database configuration.