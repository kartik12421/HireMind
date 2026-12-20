import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaCoins, FaHireAHelper, FaPlusCircle } from "react-icons/fa";
import { FiFileText, FiMap, FiPlus, FiSidebar, FiStar } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  {
    icon: <FiFileText size={15} />,
    label: "Resume Builder",
    path: "/resume-builder",
  },
  {
    icon: <FiMap size={15} />,
    label: "Roadmap Builder",
    path: "/roadmap",
  },
  {
    icon: <FiStar size={15} />,
    label: "Resume Scorer",
    path: "/scorer",
  },
];

function Sidebar({
  user,
  onNewInterview,
  onLogOut,
  sidebarOpen,
  setSidebarOpen,
  mobileOpen,
  setMobileOpen,
}) {
  const navigate = useNavigate();

  const avatar = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const inner = (
    <div className="flex flex-col h-full">
      <div
        className={`px-3 h-13 border-b border-black/8 shrink-0 flex items-center ${
          sidebarOpen ? "justify-between" : "justify-center"
        }`}
      >
        {sidebarOpen && (
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#000000] flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
              <FaHireAHelper size={20} color="white" />
            </div>
            <motion.span
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className="font-extrabold text-sm tracking-tight text-[#0A0A0A] whitespace-nowrap"
            >
              HireMind
            </motion.span>
          </div>
        )}

        <div className="flex items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex text-black/30 hover:text-[#0A0A0A] transition-colors shrink-0 cursor-pointer"
            aria-label="Toggle sidebar"
          >
            <FiSidebar size={20} color="black" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-black/30 hover:text-[#0A0A0A] transition-colors shrink-0 cursor-pointer"
            aria-label="Close mobile menu"
          >
            <FiSidebar size={20} color="black" />
          </motion.button>
        </div>
      </div>

      <div className="px-2.5 pt-3 pb-1.5 shrink-0">
        {/* New interview button */}
        <motion.button
          type="button"
          onClick={() => {
            onNewInterview?.();
            setMobileOpen?.(false);
          }}
          whileTap={{ scale: 1.03 }}
          whileHover={{ scale: 1.01 }}
          className={`w-full flex items-center gap-2 bg-[#000000] text-white font-semibold rounded-lg py-2 transition-all shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:bg-[#1a1a1a] cursor-pointer ${
            sidebarOpen ? "px-2.5" : "justify-center px-0"
          }`}
        >
          <FiPlus size={15} className="shrink-0" />
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="text-xs whitespace-nowrap"
              >
                New Interview
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="px-3 pt-2.5 pb-1 text-[10px] font-semibold uppercase tracking-widest text-black/30"
          >
            Agents
          </motion.p>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="flex flex-col gap-1 px-2.5 flex-1">
        {NAV_ITEMS.map((nav, i) => (
          <motion.button
            type="button"
            key={nav.path ?? i}
            onClick={() => {
              navigate(nav.path);
              setMobileOpen?.(false);
            }}
            whileHover={{ x: sidebarOpen ? 3 : 0 }}
            transition={{ duration: 0.15 }}
            className={`flex items-center gap-2.5 rounded-lg py-2 transition-all text-xs cursor-pointer font-medium hover:bg-black/5 ${
              sidebarOpen ? "px-2.5" : "justify-center px-0"
            }`}
          >
            <span className="shrink-0">{nav.icon}</span>
            {sidebarOpen && (
              <span className="whitespace-nowrap">{nav.label}</span>
            )}
          </motion.button>
        ))}
      </nav>

      {/* Coins & profile */}
      <div className="border-t border-black/8 p-2.5 shrink-0">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              onClick={() => {
                navigate("/pricing");
                setMobileOpen?.(false);
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="group flex cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-white/10 bg-[#000000]/90 backdrop-blur-2xl px-2.5 py-1.5 mb-2.5 transition-all hover:border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              <div className="flex items-center gap-1.5">
                <FaCoins size={15} className="text-yellow-500 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-white/70 font-medium">
                    Interview Coins
                  </span>
                  <span className="text-xs font-bold text-white">
                    {user?.interviewCoins ?? 0}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <FaPlusCircle
                  size={17}
                  className="text-white/80 transition-transform duration-200 group-hover:scale-110"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`flex items-center gap-2 ${
            sidebarOpen ? "justify-between" : "justify-center"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full bg-[#000000] flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-[10px]">{avatar}</span>
            </div>
            {sidebarOpen && user?.name && (
              <span className="text-xs font-medium text-[#0A0A0A] truncate">
                {user.name}
              </span>
            )}
          </div>

          {sidebarOpen && onLogOut && (
            <button
              type="button"
              onClick={onLogOut}
              className="text-[11px] font-medium text-black/50 hover:text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
            >
              Log out
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 300 : 70 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="hidden md:flex fixed top-0 left-0 h-screen bg-white border-r border-black/8 flex-col z-40 overflow-hidden"
      >
        {inner}
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="relative w-72 max-w-[80vw] h-screen bg-white border-r border-black/8 flex-col z-10 overflow-hidden"
            >
              {inner}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
