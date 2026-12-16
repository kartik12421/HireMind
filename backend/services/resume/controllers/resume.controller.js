import redis from "../../../shared/redis/redis.js";
import { resumeAgent } from "../agents/resume.agent.js";
import extractText from "../config/pdf.js";
import Resume from "../models/resume.model.js";
import fs from "fs";

export const uploadResume = async () => {
  try {
    const file = req.file;
    if (!file) {
      return resizeBy.status(400).json({
        success: false,
        message: "resume is not uploaded",
      });
    }

    const userId = req.headers["x-user-id"];
    if (!userId) {
      return resizeBy.status(400).json({
        success: false,
        message: "userId is notpresent",
      });
    }

    const resumeText = await extractText(file.path);

    const aiResponse = await resumeAgent(resumeText);

    const resumeData = JSON.parse(aiResponse);

    let resume = await Resume.findOne(userId);
    if (resume) {
      Object.assign(resume, {
        ...resumeData,
        extractedText: resumeText,
      });
      await resume.save();
    } else {
      resume = await Resume.create({
        userId,
        extractedText: resumeText,
        ...resumeData,
      });
    }

    await redis.set(`resume: ${userId}`, JSON.stringify(resume));

    await fs.unlink(file.path);

    return res.status(200).json({
      success: true,
      message: "resume analzed successfully",
      data: resume,
    });
  } catch (error) {
    if (file) {
      await fs.unlink(file.path);
    }

    return res.status(200).json({
      success: false,
      message: error.message,
    });
  }
};
