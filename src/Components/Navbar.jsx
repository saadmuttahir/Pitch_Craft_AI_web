import React from "react";
import { Link } from "react-router-dom";
import logo2 from "../assets/logo2.png";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black backdrop-blur-xl border-b border-pink-500/20 flex justify-between items-center px-6 md:px-10 py-3 shadow-lg">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <img
          src={logo2}
          alt="PitchCraft logo"
          className="w-12 h-10 rounded-lg shadow-md shadow-pink-500/30 border border-pink-500/30"
        />
        <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
          PitchCraft
        </h1>
      </div>

      {/* Navbar Links */}
      <nav className="hidden md:flex gap-6 text-sm font-semibold">
        <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Home
        </Link>
        <Link to="/dashboard" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Dashboard
        </Link>
        <Link to="/createpitch" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Create Pitch
        </Link>
        <Link to="/chat-ai" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Chat AI
        </Link>
        <Link to="/export" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Export Pages
        </Link>
        <Link to="/color-logo" className="text-gray-300 hover:text-white px-3 py-2 rounded-lg">
          Logo/Color
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
