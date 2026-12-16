import React from "react";

const Navbar = ({ label }) => {
  return (
    <div className="fixed inset-x-0 top-0 z-10 border-b border-black/10 bg-white/80 backdrop-blur-xl"></div>
  );
};

function Scorer({ user, setUser }) {
  return (
    //upload section
    <div className="min-h-screen bg-white text-[#0A0A0A]">
        <Navbar label="Resume Scorer" />
    </div>
  );
}

export default Scorer;
