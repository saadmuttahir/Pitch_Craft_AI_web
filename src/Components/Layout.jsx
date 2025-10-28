import React from "react";
import Sidebar from "../Components/Sidebar";
import Navbar from "../Components/Navbar";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const location = useLocation();

  // Hide both Sidebar and Navbar on Home ("/")
  const isHome = location.pathname === "/";

  // If it's home, render only the Outlet (no layout)
  if (isHome) {
    return <Outlet />;
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar only on non-home pages */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
