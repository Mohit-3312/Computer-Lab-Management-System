import express from "express";
import { login, logout, getMe } from "../controller/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const routes = express.Router();

routes.post("/login", login);
routes.post("/logout", logout);
routes.get("/me", protect, getMe);

export default routes;
