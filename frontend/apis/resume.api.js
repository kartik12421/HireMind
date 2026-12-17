import api from "../utils/axios.js";

export const getResumeData = async () => {
  try {
    const response = await api.get("/api/resume/get-resume");
    return response.data;
  } catch (error) {
    return null;
  }
};
