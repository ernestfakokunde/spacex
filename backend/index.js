import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./db/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// Connect to database
connectDb();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  console.log("App is running successfully");
  res.status(200).json({
    message: "Backend is running successfully",
    endpoints: [
      "POST /api/auth/signup",
      "POST /api/auth/signin",
    ],
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});