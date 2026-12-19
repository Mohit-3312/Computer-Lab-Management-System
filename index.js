import app from "./app.js";
import cors from "cors";
import express from "express";
import routes from "./routes/authRoutes.js";

app.use(cors());
app.use(express.json());

app.use("/api/auth", routes);

app.listen(3000, () => {
  console.log("server is running on http://localhost:3000/api");
});
