import app from "./app.js";
import cors from "cors";
import express from "express";
import routes from "./routes/authRoutes.js";
import dotenv from "dotenv";
import connectDB from "./config/dbConnect.js";

dotenv.config();

app.use(cors());
app.use(express.json());

app.use("/api/auth", routes);
connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("server is running on http://localhost:3000/api");
  });
});
