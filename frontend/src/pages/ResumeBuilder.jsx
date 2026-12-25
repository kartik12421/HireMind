import React, { useState } from "react";
import ResumeForm from "../components/resumeBuilder/ResumeForm.jsx";
import initialData from "../components/resumeBuilder/initialData.js";
import { motion } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiEye } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import PreviewResume from "../components/resumeBuilder/PreviewResume.jsx";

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
  const [step, setStep] = useState(1);
  const [data, setData] = useState(initialData);
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  const progressPct = (step / TOTAL_STEPS) * 100;
  const activeStep = STEPS.find((s) => s.step === step);

  const goPrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const goNxt = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    }
  };

  const isLastStep = step === STEPS.length;

  if (showPreview) {
    return (
      <PreviewResume
        data={data}
        user={user}
        setUser={setUser}
        onBack={() => setShowPreview(false)}
      />
    );
  }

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

          <button
            onClick={() => setShowPreview(true)}
            className="flex h-8 items-center justify-center gap-2 rounded-lg border border-black/15 text-black/60 transition px-2 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
          >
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

            <div className="border-t border-black/15 mt-6 mb-4" />

            <div className="flex items-center justify-between">
              <button
                onClick={goPrev}
                type="button"
                disabled={step === 1}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-all ${
                  step === 1
                    ? "border-black/8 text-black/25 cursor-not-allowed"
                    : "border-black/20 text-black/60 hover:border-black/40 hover:text-[#0A0A0A]"
                }`}
              >
                <FiArrowLeft size={17} />
                <span className="hidden sm:block">Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {STEPS.map((s) => (
                  <button
                    onClick={() => setStep(s.step)}
                    key={s.step}
                    className={`rounded-full transition-all ${
                      s.step === step
                        ? "w-4 h-1.5 bg-[#0A0A0A]"
                        : s.step < step
                          ? "w-1.5 h-1.5 bg-black/35"
                          : "w-1.5 h-1.5 bg-black/12"
                    }`}
                  />
                ))}
              </div>

              {isLastStep ? (
                <button
                  onClick={() => setShowPreview(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#000000]/90 backdrop-blur-2xl border border-white/10 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:border-white/20 transition-all"
                >
                  <FiEye size={14} />{" "}
                  <span className="hidden sm:block">Preview Resume</span>
                </button>
              ) : (
                <button
                  onClick={goNxt}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#000000]/90 backdrop-blur-2xl border border-white/10 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:border-white/20 transition-all"
                >
                  <span className="hidden sm:block">Next</span>
                  <FiArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* step 2 */}
    </div>
  );
}

export default ResumeBuilder;
