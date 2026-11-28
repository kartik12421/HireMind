import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/db.js";

// import dns from "dns";
// dns.setServers([
//   "1.1.1.1",
//   "8.8.8.8"
// ]);

dotenv.config();

const app = express();

const port = process.env.PORT || 6001;

app.get("/", (req, res) => {
  res.send("hello from auth service");
});

app.listen(port, () => {
  console.log(`auth service listening at: ${port}`);
  connectDb();
});
