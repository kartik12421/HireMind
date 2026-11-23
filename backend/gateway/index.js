import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";

dotenv.config();

const app = express();

const port = process.env.PORT || 6000;

app.get("/", (req, res) => {
  res.send("hello from gateway");
});

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL))

app.listen(port, () => {
  console.log(`gateway listening at: ${port}`);
});
