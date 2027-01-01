import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/db.js";
import resumeRouter from "./routes/resume.route.js";

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 8002;

app.get("/", (req, res) => {
  res.send("hello from resume service");
});
app.use("/", resumeRouter);

app.listen(port, () => {
  console.log(`resume service listening at: ${port}`);
  connectDb();
});
