import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { useState } from "react";
import { useEffect } from "react";
import { getCurrentUser } from "../apis/user.api.js";
import Scorer from "./pages/Scorer.jsx";
import { getResumeData } from "../apis/resume.api.js";
import { useDispatch } from "react-redux";
import { setResume } from "./redux/resumeSlice.js";
import ResumeBuilder from "./pages/ResumeBuilder.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [loader, setLoader] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      const data = await getCurrentUser();
      setUser(data?.user);
      setLoader(false);
    };

    getUser();
  }, {});

  useEffect(() => {
    const getResume = async () => {
      const res = await getResumeData();
      dispatch(setResume(res?.data));
    };

    getResume();
  }, {});

  //loader
  if (loader) {
    return (
      <div className="fixed top-0 left-0 w-full z-999">
        <div className="h3 bg-black animate-pulse w-full"></div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Home setUser={setUser} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/scorer"
          element={
            user ? (
              <Scorer user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/resume-builder"
          element={
            user ? (
              <ResumeBuilder user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;
