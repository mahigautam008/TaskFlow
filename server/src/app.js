import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
// import boardRoutes from "./routes/boardRoutes.js";

dotenv.config();

const app = express();

// ================= Database =================
connectDB();

// ================= Middlewares =================
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ================= Home Route =================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 TaskFlow Backend Running Successfully",
  });
});

// ================= API Routes =================
app.use("/api/auth", authRoutes);
// app.use("/api/boards", boardRoutes);

// ================= 404 =================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});
export default app;