import express from "express";
import cors from "cors";
import routes from "./routes/authRoutes.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(cookieParser());

app.use(cors());
app.use(express.json());

app.use("/api/auth", routes);

app.get("/api/", (req, res) => {
  res.send("this is server page");
});

export default app;
