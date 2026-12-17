import { motion } from "motion/react";
import { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios.js";
import { useDispatch, useSelector } from "react-redux";
import { setResume } from "../redux/resumeSlice.js";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

const ScoreRing = ({ score }) => {
  const numericScore = Number(score);
  const safeScore = Number.isFinite(numericScore)
    ? Math.min(100, Math.max(0, numericScore))
    : 0;
  const color = safeScore >= 75 ? "#7c3aed" : safeScore >= 50 ? "#f59e0b" : "#ef4444";
  return (
    <div className="relative flex items-center justify-center">
      <RadialBarChart
        width={110}
        height={110}
        cx={55}
        cy={55}
        innerRadius={40}
        outerRadius={53}
        startAngle={90}
        endAngle={-270}
        data={[{ value: safeScore, fill: color }]}
        barSize={8}
      >
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        <RadialBar
          background={{ fill: "#e5e7eb" }}
          dataKey="value"
          cornerRadius={8}
        />
      </RadialBarChart>

      <div></div>
    </div>
  );
};

const Navbar = ({ label }) => {
  const navigate = useNavigate();
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-10 border-b border-black/10 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-start px-3 sm:px-1.5">
        <div
          onClick={() => navigate("/dashboard")}
          className="flex cursor-pointer items-center gap-2.5"
        >
          <span className="text-sm font-extrabold sm:text-base text[10px] text-[#0A0A0A]">
            HireMind
          </span>
          <span className="hidden rounded bg-black/5 px-1.5 py-0.5 text-[10px] sm:block">
            {label}
          </span>
        </div>
      </div>
    </motion.nav>
  );
};

function Scorer({ user, setUser }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { resume } = useSelector((state) => state.resume);

  const uploadResume = async () => {
    if (!file) {
      alert("Please upload Resume pdf");
      return;
    }
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("resume", file);

      const res = await api.post("/api/resume/upload", formData);
      dispatch(setResume(res?.data?.data));
      console.log(res);
      setLoading(false);
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
      setLoading(false);
    }
  };

  if (resume)
    return (
      <div className="min-h-screen bg-white text-[#0A0A0A]">
        <Navbar label="Resume Scorer" />

        <section className="max-w-6xl mx-auto px-3 pt-10 sm:pt-20 pb-8 space-y-3">
          {/* header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[15px] font-semibold text-black/80 tracking-widest uppercase mb-0.5">
                Analysis of your resume
              </p>
              <h2 className="text-lg font-bold">{resume?.name}</h2>
            </div>
            <button
              onClick={() => dispatch(setResume(null))}
              className="text-[15px] sm:text-s text-black/70 hover:text-[#0A0A0A] border border-black/35 hover:border-black/90 px-2.5 py-1 rounded-lg transition-colors"
            >
              Upload again
            </button>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, duration: 0.5 }}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-4 sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
          >
            <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent pointer-events-none" />

            {/* chart */}
            <div className="relative">
              <ScoreRing score={resume?.score} />
            </div>
          </motion.div>
        </section>
      </div>
    );
  return (
    //upload section
    <div className="min-h-screen bg-white text-[#0A0A0A]">
      {/* navbar */}
      <Navbar label="Resume Scorer" />

      <section className="flex min-h-screen items-center justify-center px-3 pt-10 pb-6">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, duration: 0.5 }}
          className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.25)] sm:p-6"
        >
          <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent pointer-events-none" />
          <p className="relative text-[10px] text-white/40 tracking-widest uppercase mb-1.5">
            Step 1 to 2
          </p>
          <div className="relative w-full h-1 bg-white/10 rounded-full mb-4" />
          <div className="h-1 bg-white rounded-full w-1/2"></div>
          <h2 className="relative text-lg font-bold mb-1 text-white">
            Upload your Resume
          </h2>
          <p className="relative text-white/45 text-xs mb-4">
            We will score your resume and provide excellent feedback
          </p>
          <label
            className={`relative flex flex-col items-center justify-center w-full h-40 sm:h-48 rounded-2xl border-2 border-dashed cursor-pointer transition-colors ${
              file
                ? "border-white/40 bg-white/6"
                : "border-white/15 bg-white/3 hover:border-white/30"
            }`}
          >
            <FiUploadCloud
              className={`text-4xl sm:text-6xl mb-2.5 ${file ? "text-white" : "text-white/30"}`}
            />
            <p className="text-xs font-medium text-white/80">
              {file ? file.name : "Click or drag PDF here"}
            </p>
            <p className="text-[10px] text-white/35 my-1">
              PDF only - Max size 20MB
            </p>

            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <motion.button
            onClick={uploadResume}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 1.3 }}
            disabled={!file || loading}
            className="relative mt-4 w-full h-10 rounded-xl font-semibold text-xs bg-white text-[#0A0A0A] shadow-[0_4px_14px_rgba(255,255,255,0.15)] hover:bg-white/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Analyzing ..." : "Score Resume"}
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}

export default Scorer;
