import React, { useState } from "react";
import ResumeForm from "../components/resumeBuilder/ResumeForm.jsx";
import initialData from "../components/resumeBuilder/initialData.js";
import { motion } from "motion/react";
import { FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const STEPS = [
  {
    step: 1,
    title: "Personal Information",
    subtitle: "Your basic contact details",
  },
  {
    step: 2,
    title: "Professional Summary",
    subtitle: "A quick intro about yourself",
  },
  { step: 3, title: "Skills", subtitle: "Your technical skills" },
  {
    step: 4,
    title: "Work Experience",
    subtitle: "Your past jobs & internships",
  },
  { step: 5, title: "Projects", subtitle: "Projects you have built" },
  { step: 6, title: "Education", subtitle: "Your academic background" },
];

const TOTAL_STEPS = STEPS.length;

function ResumeBuilder({ user, setUser }) {
  const [step, setSteps] = useState(1);
  const [data, setData] = useState(initialData);
  const navigate = useNavigate();
  const progressPct = (step / TOTAL_STEPS) * 100;
  const activeStep = STEPS.find((s) => s.step === step);

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] flex flex-col">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky inset-x-0 top-0 z-10 border-b border-black/10 bg-white/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-3 sm:px-1.5">
          <div
            onClick={() => navigate("/dashboard")}
            className="flex cursor-pointer items-center gap-2.5"
          >
            <span className="text-sm font-extrabold sm:text-base text[10px] text-[#0A0A0A]">
              HireMind
            </span>
            <span className="hidden rounded bg-black/5 px-1.5 py-0.5 text-[10px] sm:block">
              Resume Builder
            </span>
          </div>

          <button className="flex h-8 items-center justify-center gap-2 rounded-lg border border-black/15 text-black/60 transition px-2 hover:border-[#0A0A0A] hover:text-[#0A0A0A]">
            <FiEye size={15} />
          </button>
        </div>
      </motion.nav>

      {/* main container */}
      <div className="flex-1 px-3 py-4 sm:px-6 sm:py-8">
        <div className="mx-auto w-full max-w-2xl">
          <div className="mb-4">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[10px] text-black/50 font-medium">
                STEP {step} OF {TOTAL_STEPS} - {progressPct}
              </p>

              <p className="hidden text-[10px] text-black/40 sm:block">
                {Math.round(progressPct)}% Completed
              </p>
            </div>

            <div className="w-full h-1 bg-black/13 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0A0A0A] rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-3">
              <h2 className="text-xl font-bold sm:text-2xl">
                {activeStep.title}
              </h2>
              <p>{activeStep.subtitle}</p>
            </div>
          </div>

          <div className="border-t border-black/15 mb-4" />
      <div className="mx-auto w-full max-w-2xl px-3 sm:px-6">
      {/* step 1 */}
        <ResumeForm step={step} data={data} setData={setData} />
      </div>
        </div>
      </div>

      {/* step 2 */}
    </div>
  );
}

export default ResumeBuilder;
