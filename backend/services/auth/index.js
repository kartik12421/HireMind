import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./configs/db.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";

// import dns from "dns";
// dns.setServers([
//   "1.1.1.1",
//   "8.8.8.8"
// ]);

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT || 6001;

app.get("/", (req, res) => {
  res.send("hello from auth service");
});

app.use("/", authRouter);

app.listen(port, () => {
  console.log(`auth service listening at: ${port}`);
  connectDb();
});
