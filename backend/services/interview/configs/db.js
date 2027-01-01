import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("interview db connected");
  } catch (error) {
    return error;
  }
};
