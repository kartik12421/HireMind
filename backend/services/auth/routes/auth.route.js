import express from "express";
import { GoogleAuth, LogOut } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/login", GoogleAuth);
authRouter.get("/logout", LogOut);

export default authRouter;
