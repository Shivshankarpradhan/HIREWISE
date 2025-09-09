// Import necessary modules
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userRoutes from "./Routes/UserRoutes.js";
import resumeRoutes from "./Routes/resumeRoutes.js";
import interviewRoutes from "./Routes/interviewRoutes.js";

// Create an Express app
const app = express();

// ✅ Enable CORS for React frontend
app.use(cors({ origin: "http://localhost:3000" })); 
// If you want to allow all origins during dev, just use: app.use(cors());

app.use(express.json());

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/interview", interviewRoutes);
// MongoDB connection function
const start = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://pswadhin072:VRX9ZyPrS3XV5UAk@hirewise.mxkvqv6.mongodb.net/?retryWrites=true&w=majority&appName=Hirewise"
    );
    console.log("Connected to MongoDB");

    app.listen(8080, () => {
      console.log("Server listening on port 8080");
    });
  } catch (error) {
    console.error("Error connecting to DB:", error);
  }
};

// Start the app
start();
