import React from "react";
import { FaX } from "react-icons/fa6";

function Login({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md px-4">
      <div className="relative w-full max-w-sm bg-[#0A0A0A]/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
        <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent pointer-events-none" />
        <div className="relative p-7">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/30 hover:text-white transition-colors"
          >
            <FaX size={17} />
          </button>

          <h2 className="text-lg font-bold text-center mb-2 text-white">
            Sign in to <span className="font-extrabold text-lg tracking-wide text-[#00FFFF]">HireMind</span>
          </h2>
          <p className="text-white/45 text-center text-xs">Continue your AI journey with HireMind</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
