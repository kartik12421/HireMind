import { app } from "../configs/firebase";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model";

export const GoogleAuth = async (req, res) => {
  try {
    const { token } = req.body();
    const decoded = await getAuth(app).verifyIdToken(token);
    let user = await User.findOne({
      firebaseId: decoded.uid,
    });
    if (!user) {}
  } catch (error) {
    return error;
  }
};
