import express from "express";

const routes = express.Router();

routes.get("/register", (req, res) => {
  res.send("this is login page");
});

export default routes;
