import { app } from "../configs/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import crypto from "crypto";
import redis from "../../../shared/redis/redis.js";

export const GoogleAuth = async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = await getAuth(app).verifyIdToken(token);
    let user = await User.findOne({
      firebaseId: decoded.uid,
    });
    if (!user) {
      user = await User.create({
        firebaseId: decoded.uid,
        name: decoded.name,
        email: decoded.email,
      });
    }

    const sessionId = crypto.randomUUID();

    await redis.set(
      `session: ${sessionId}`,
      JSON.stringify({
        userId: user._id,
        name: user.name,
        email: user.email,
        interviewCoins: user.interviewCoins,
      }),
      "EX",
      7 * 24 * 60 * 60,
    );

    res.cookie("session", sessionId, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httponly: true,
      sameSite: "strict",
      secure: false,
      path: "/",
    });

    return res.status(200).json({
      message: "user authenticated successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        interviewCoins: user.interviewCoins,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "internal server error", error: error.message });
  }
};

export const LogOut = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    if (sessionId) {
      await redis.del(`session: ${sessionId}`);
    }
    res.clearCookie("session", {
      httponly: true,
      sameSite: "strict",
      secure: false,
      path: "/",
    });

    return res
      .status(200)
      .json({ success: true, message: "LogOut successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `LogOut error: ${error}` });
  }
};

export const useCoin = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    if (!sessionId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const session = await redis.get(`session: ${sessionId}`);
    const sessionData = JSON.parse(session);

    const { coins, action } = req.body;
    if (!coins) {
      return res
        .status(400)
        .json({ success: false, message: "coins are required" });
    }
    const user = await User.findById(sessionData.userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (user.interviewCoins < coins) {
      return res.status(403).json({
        success: true,
        message: "Not enough interview coins",
        interviewCoins: user.interviewCoins,
      });
    }

    user.interviewCoins -= coins;

    await user.save();

    await redis.set(
      `session: ${sessionId}`,
      JSON.stringify({
        userId: user._id,
        name: user.name,
        email: user.email,
        interviewCoins: user.interviewCoins,
      }),
      "EX",
      7 * 24 * 60 * 60,
    );

    return res.status(200).json({
      success: true,
      message: "Interview coins updated successfully",
      action,
      interviewCoins: user.interviewCoins,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `coin error: ${error.message}` });
  }
};
