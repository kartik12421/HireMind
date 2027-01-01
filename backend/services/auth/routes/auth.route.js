import express from "express";
import { GoogleAuth, LogOut, useCoin } from "../controllers/auth.controller.js";

const authRouter = express.Router();

authRouter.post("/login", GoogleAuth);
authRouter.get("/logout", LogOut);
authRouter.post("/use-coins", useCoin);

export default authRouter;
