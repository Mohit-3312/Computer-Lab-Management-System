import express from "express";

const app = express();

app.get("/api/", (req, res) => {
  res.send("this is server page");
});

export default app;
