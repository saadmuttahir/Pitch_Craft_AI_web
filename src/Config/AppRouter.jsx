import { useEffect, useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { Spin } from "antd";
import { onAuthStateChanged, auth } from "./Firebase";

// Pages
import SignUpPage from "../Pages/SignUpPage";
import LoginPage from "../Pages/LoginPage";
import Dashboard from "../Pages/Dashboard";
import CreatePitch from "../Pages/CreatePitch";
import ChatAI from "../Pages/ChatAI";
import Home from "../Pages/Home";
import Layout from "../Components/Layout";
import Colorlogo from "../Pages/Colorlogo";
import ExportPages from "../Pages/ExportPages";

function AppRouter() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user || null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="w-screen h-screen flex justify-center items-center bg-black">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Routes>
      {/* 🔓 Public Routes */}
      {!user && (
        <>
          <Route path="/" element={<Home />} /> {/* ✅ Home without sidebar */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}

      {/* 🔒 Protected Routes */}
      {user && (
        <>
          {/* Home page still accessible (without sidebar) */}
          <Route path="/" element={<Home />} /> 

          {/* All other routes use Layout (Sidebar + Navbar) */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/createpitch" element={<CreatePitch />} />
            <Route path="/chat-ai" element={<ChatAI />} />
            <Route path="/export-pages" element={<ExportPages />} />
            <Route path="/color-logo" element={<Colorlogo />} />
          </Route>

          {/* Default fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  );
}

export default AppRouter;
