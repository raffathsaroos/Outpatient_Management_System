import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/user.route.js";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital_db_v2";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Outpatient Management System API is running" });
});

app.use("/api", userRoutes);

// Unknown API addresses.
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API endpoint not found." });
});

// Anything unexpected, including badly formed JSON.
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  res
    .status(status)
    .json({ message: status === 500 ? "Internal server error." : error.message });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });