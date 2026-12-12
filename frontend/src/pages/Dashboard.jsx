import { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios.js";

function Dashboard({ user, setUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogOut = async () => {
    try {
      const res = await api.get("/api/auth/logout");

      if (res.data.success) {
        setUser(null);
        navigate("/");
      }
    } catch (error) {
      return false;
    }
  };
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen text-[#0A0A0A] font-sans flex">
      {/* sidebar */}
      <Sidebar
        user={user}
        onNewInterview={() => navigate("/interview")}
        onLogOut={handleLogOut}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
    </div>
  );
}

export default Dashboard;
