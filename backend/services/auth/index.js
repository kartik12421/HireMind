import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const port = process.env.PORT || 8001

app.get("/", (req, res) => {
  res.send("hello from auth");
});

app.listen(port, () => {
  console.log(`gateway listening at: ${port}`);
});
