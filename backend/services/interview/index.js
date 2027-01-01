import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/db.js";

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 8003;

app.get("/", (req, res) => {
  res.send("hello from interview service");
});


app.listen(port, () => {
  console.log(`interview service listening at: ${port}`);
  connectDb();
});
