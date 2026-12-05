import { motion } from "motion/react";
import { FaArrowAltCircleRight, FaHireAHelper } from "react-icons/fa";
import Login from "../components/Login.jsx";
import { useState } from "react";

function Home({ setUser }) {
  const [displayLogin, setShowlogin] = useState(false);
  return (
    <div className="bg-white text-[#0A0A0A] font-sans min-h-screen overflow-x-hidden">
      {/* navbar */}
      <motion.nav className="fixed top-0 left-0 right-0 z-50 h-13 flex items-center justify-between px-5 bg-white/70 backdrop-blur-xl border-b border-black/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#0A0A0A] flex items-center justify-center shadow-[0_4px_14px_rgba(0, 0, 0, 0.18)]">
            <FaHireAHelper size={27} color="white" />
          </div>
          <span className="font-extrabold text-base tracking-tight text-[#0A0A0A]">
            HireMind
          </span>
        </div>

        <motion.button
          onClick={() => setShowlogin(true)}
          whileHover={{ scale: 0.7 }}
          className="bg-[#0A0A0A]/80 backdrop-blur-2xl text-white font-semibold border border-white/10 rounded-md px-3 py-1.5 text-xs cursor-pointer transition-all hover:border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2.5"
        >
          Log In <FaArrowAltCircleRight />
        </motion.button>
      </motion.nav>

      {/* Main section */}
      <section className="relative pt-20 pb-14 overflow-hidden bg-[#F8F9FA]"></section>

      {displayLogin && (
        <Login onClose={() => setShowlogin(false)} setUser={setUser} />
      )}
    </div>
  );
}

export default Home;
