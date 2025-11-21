# HealthConnect

HealthConnect is a full-stack HealthTech application built with **Node.js, Express, TypeScript, React, and Vite**. It provides basic **user registration and login** functionality with a simple frontend connected to a backend API. This project is intended as a learning and demonstration project for modern full-stack development.

---

## **Features**

- User registration and login
- JWT token authentication (backend)
- Frontend built with React and React Router
- TypeScript used in backend for type safety
- CORS enabled to connect frontend and backend
- Development ready with Vite and ts-node-dev

---

## **Project Structure**

healthconnect/
├── client/ # Frontend React app
│ ├── src/
│ │ ├── api/ # API helper functions
│ │ ├── pages/ # Login/Register pages
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json
├── server/ # Backend Node.js + Express
│ ├── src/
│ │ ├── routes/ # API routes
│ │ └── index.ts # Main server file
│ └── package.json
├── README.md
└── .gitignore


---

## **Technologies Used**

- **Backend:** Node.js, Express, TypeScript, ts-node-dev  
- **Frontend:** React, Vite, React Router  
- **Others:** dotenv, cors, body-parser  

---

## **Setup Instructions**

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd healthconnect

2. Backend Setup
cd server
npm install


Create a .env file in server/:

PORT=5000
JWT_SECRET=your_secret_key


Start backend server:

npm run dev


Server will run at: http://localhost:5000

3. Frontend Setup
cd ../client
npm install
npm run dev


Frontend will run at: http://localhost:5174

Usage

Open frontend URL: http://localhost:5174

Navigate to Register to create a new user

Navigate to Login to authenticate and receive a JWT token

You can extend this project by adding a dashboard or connecting to a real database

Notes

Ensure backend is running before trying to log in or register users.

JWT tokens are returned upon login for future protected routes.

This project is designed for educational purposes and is not production-ready.

License

This project is licensed under the MIT License.