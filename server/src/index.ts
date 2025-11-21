import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usersRouter from "./routes/users";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "http://localhost:5174" })); // allow frontend
app.use(express.json());

// Routes
app.use("/api/users", usersRouter);

// Sample endpoint
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from HealthConnect backend!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
