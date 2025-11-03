# 🚀 QualiNexus

A full-stack MERN (MongoDB, Express, React, Node.js) platform designed to connect clients with a curated and vetted pool of professional web developers, ensuring 100% project quality through an integrated Agile project management ecosystem.

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite), React Router, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Atlas)
* **Authentication:** JSON Web Tokens (JWT), bcrypt.js
* **Tooling:** Mongoose, Dotenv

---

## 🚦 How to Run

This project is a monorepo containing two separate applications: `backend` (the API) and `frontend` (the React client). You must run both simultaneously.

### 1. Run the Backend (API)

```bash
# 1. Navigate to the backend folder
cd backend

# 2. Install dependencies (only once)
npm install

# 3. Run the server (uses nodemon)
npm run dev

# Server will be running on http://localhost:5000

# 1. Open a new terminal
# 2. Navigate to the client folder
cd frontend/client

# 3. Install dependencies (only once)
npm install

# 4. Run the client app
npm run dev

# Client will be running on http://localhost:5173

