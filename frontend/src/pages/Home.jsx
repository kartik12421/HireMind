import { motion } from "motion/react";
import { FaArrowAltCircleRight, FaHireAHelper } from "react-icons/fa";
import Login from "../components/Login.jsx";
import { useState } from "react";
import dashboard from "../../assets/dashboard.png";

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
          whileTap={{ scale: 0.9 }}
          className="bg-[#0A0A0A]/80 backdrop-blur-2xl text-white font-semibold border border-white/10 rounded-md px-3 py-1.5 text-xs cursor-pointer transition-all hover:border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2.5"
        >
          Log In <FaArrowAltCircleRight />
        </motion.button>
      </motion.nav>

      {/* Main section */}
      <section className="relative pt-20 pb-14 overflow-hidden bg-[#F8F9FA]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-black/4 blur-[90px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-flex items center px-3 py-1.5 rounded-full border border-black/15 text-black/70 text-xs font-medium mb-4"
          >
            AI powered Interview preperation and Resume review platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="text-3xl md:text-5xl font-extrabold leading-[1.1] tracking-tight mb-4 text-[#0A0A0A] [text-shadow:0_4px_24px_rgba(0,0,0,0.12)]"
          >
            Job Interview <br />
            <span className="text-black/30">
              Don't need to Worry
            </span> <br /> Anymore !!!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.23 }}
            className="text-black/45 text-m leading-relaxed max-w-md mx-auto mb-6 [text-shadow:0_2px_10px_rgba(0, 0, 0, 0.06)]"
          >
            Welcome, HireMind is a AI powered interview preperation platform
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
          >
            <motion.button
              onClick={() => setShowlogin(true)}
              whileHover={{
                scale: 1.7,
                boxShadow: "0 0 36px rgba(0, 0, 0, 0.18)",
              }}
              whileTap={{ scale: 0.9 }}
              className="relative overflow-hidden bg-[#0A0A0A]/80 backdrop-blur-2xl text-white font-bold px-5 py-2.5 rounded-lg text-xs cursor-pointer border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all hover:border-white/20"
            >
              <span className="flex items-center gap-2 justify-center">
                Get Started for Free <FaArrowAltCircleRight />
              </span>
              <span className="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg"></span>
            </motion.button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="mt-10 rounded-lg overflow-hidden shadow-[0_0_60px_rgba(0, 0, 0, 0.06)]"
          >
            {/* testing image */}
            <img
              src={dashboard}
              alt="dashboard image"
              className="w-full h-auto object-cover block"
            />
          </motion.div>
        </div>
      </section>

      {/* Agents */}
      <section className="py-16 bg-[#F8F9FA]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <div></div>

            <h2></h2>

            <p></p>
          </div>
        </div>
      </section>

      {displayLogin && (
        <Login onClose={() => setShowlogin(false)} setUser={setUser} />
      )}
    </div>
  );
}

export default Home;
