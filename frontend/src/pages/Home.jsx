import { motion } from "motion/react";
import { FaHireAHelper } from "react-icons/fa";

function Home() {
  return (
    <div className="bg-white text-[#0A0A0A] font-sans min-h-screen overflow-x-hidden">
      {/* navbar */}
      <motion.nav className="fixed top-0 left-0 right-0 z-50 h-13 flex items-center justify-between px-5 bg-white/70 backdrop-blur-xl border-b border-black/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0A0A0A] flex items-center justify-center shadow-[0_4px_14px_rgba(0, 0, 0, 0.18)]">
            <FaHireAHelper size={27} color="white"/>
          </div>
          <span className="font-extrabold text-base tracking-tight text-[#0A0A0A]">HireMind</span>
        </div>
      </motion.nav>
    </div>
  );
}

export default Home;
