import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { FaX } from "react-icons/fa6";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/firebase.js";
import api from "../../utils/axios.js";

function Login({ onClose, setUser }) {
  const handleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();
      const response = await api.post("/api/auth/login", { token });

      setUser(response?.data?.user);

      onClose();
    } catch (error) {
      console.error(
        "Login failed at step:",
        error.response?.data || error.message,
      );
    }
  };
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
            Sign in to{" "}
            <span className="font-extrabold text-lg tracking-wide text-[#00FFFF]">
              HireMind
            </span>
          </h2>
          <p className="text-white/45 text-center text-xs">
            Continue your AI journey with HireMind
          </p>

          <div className="mt-7">
            <motion.button
              onClick={handleAuth}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-white/15 bg-white/10 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.14] shadow-inner transition-all"
            >
              <FcGoogle size={20} aria-hidden="true" />
              <span className="text-sm font-medium text-white">
                Continue with Google
              </span>
            </motion.button>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-black/30 p-4 text-center">
          <p className="text-white/50 text-xs">
            Made by KJ with power of Firebase
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
