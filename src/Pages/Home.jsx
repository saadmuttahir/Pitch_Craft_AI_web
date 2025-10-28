import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FilePlus2,
  FolderOpen,
  Download,
  Palette,
  MessageSquareText,
  BarChart3,
  Users,
  Clock,
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Dashboard",
      desc: "View, manage, and track all your AI-generated pitch decks in one place.",
      link: "/dashboard",
      icon: <LayoutDashboard className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Create Pitch",
      desc: "Quickly craft a new AI-powered pitch presentation with just a few prompts.",
      link: "/createpitch",
      icon: <FilePlus2 className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Chat With AI",
      desc: "Brainstorm or get instant feedback from your AI assistant.",
      link: "/chat-ai",
      icon: <MessageSquareText className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Export Pages",
      desc: "Download your generated pitch decks in professional formats.",
      link: "/export-pages",
      icon: <Download className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Color & Logo",
      desc: "Customize your theme, colors, and logo to match your brand identity.",
      link: "/color-logo",
      icon: <Palette className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "AI Analytics",
      desc: "Gain insights on pitch performance and engagement through smart analytics.",
      link: "/dashboard",
      icon: <BarChart3 className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Team Collaboration",
      desc: "Invite your teammates to collaborate and refine pitch ideas together.",
      link: "/dashboard",
      icon: <Users className="w-6 h-6 text-pink-500" />,
    },
    {
      title: "Real-time Updates",
      desc: "Experience seamless cloud syncing and live pitch progress tracking.",
      link: "/dashboard",
      icon: <Clock className="w-6 h-6 text-pink-500" />,
    },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Soft Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 via-pink-500/5 to-transparent blur-3xl animate-pulse"></div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-24 z-10"
      >
        <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent mb-6">
          Welcome to PitchCraft AI
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Your AI partner to transform ideas into stunning, investor-ready
          pitch decks in minutes. Create, analyze, and customize with ease.
        </p>
      </motion.div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-20 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-8 max-w-7xl w-full z-10"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 250 }}
            onClick={() => navigate(feature.link)}
            className="bg-[#111] border border-gray-800 p-6 rounded-2xl shadow-lg hover:border-pink-500 transition cursor-pointer flex flex-col gap-3"
          >
            <div className="flex items-center gap-3">
              {feature.icon}
              <h2 className="text-xl font-bold text-violet-400">
                {feature.title}
              </h2>
            </div>
            <p className="text-gray-400 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-24 text-center z-10"
      >
        <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent mb-4">
          Ready to Craft Your Next Big Idea?
        </h3>
        <p className="text-gray-400 mb-6">
          Start creating your AI-powered pitch presentation today.
        </p>
        <button
          onClick={() => navigate("/createpitch")}
          className="px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-violet-500 to-pink-500 hover:opacity-90 transition"
        >
          Get Started
        </button>
      </motion.div>

      {/* Footer Section */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-24 text-gray-600 text-sm pb-10 z-10"
      >
        © {new Date().getFullYear()} PitchCraft AI — Created with 💜 by Saad Muttahir Shah
      </motion.footer>
    </div>
  );
};

export default Home;
