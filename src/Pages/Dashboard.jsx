import React, { useEffect, useState } from "react";
import { supabase } from "../Config/supabaseClient";
import { auth } from "../Config/Firebase";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import { AiOutlineDownload, AiOutlineUser } from "react-icons/ai";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [pitches, setPitches] = useState([]);
  const [selectedPitch, setSelectedPitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      if (u) {
        setUser(u);
        fetchUserPitches(u.uid);
      }
    });
    return unsubscribe;
  }, []);

  const fetchUserPitches = async (uid) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("user_pitches")
      .select("*")
      .eq("firebase_uid", uid)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching pitches:", error);
    } else {
      setPitches(data);
    }
    setLoading(false);
  };

  const exportPDF = () => {
    if (!selectedPitch) return;
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.text(selectedPitch.business_name || "Untitled Pitch", 10, 10);
    doc.setFont("helvetica", "normal");
    doc.text("AI Response:", 10, 20);
    doc.text(selectedPitch.response || "No response found", 10, 30, { maxWidth: 180 });
    doc.save(`${selectedPitch.business_name || "pitch"}.pdf`);
  };

  return (
    <div className="bg-black text-white min-h-screen w-full overflow-y-auto px-6 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 border border-violet-500 px-4 py-2 rounded-full hover:bg-violet-500/20 transition"
          >
            <AiOutlineUser className="text-violet-400 text-xl" />
            <span className="text-sm font-semibold">
              {user?.displayName || "Profile"}
            </span>
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 mt-3 bg-[#111] border border-gray-800 p-5 rounded-xl w-72 shadow-lg z-50"
            >
              <h2 className="text-lg font-bold text-pink-400 mb-3">User Profile</h2>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col">
                  <label className="text-gray-400 text-sm">Email</label>
                  <input
                    type="text"
                    value={user?.email || ""}
                    disabled
                    className="bg-[#1a1a1a] text-gray-300 border border-gray-700 rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-gray-400 text-sm">Firebase UID</label>
                  <input
                    type="text"
                    value={user?.uid || ""}
                    disabled
                    className="bg-[#1a1a1a] text-gray-300 border border-gray-700 rounded-lg px-3 py-2 mt-1"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="flex flex-col lg:flex-row gap-8 w-full">

        {/* Pitches List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:w-1/3 bg-[#111] border border-gray-800 rounded-xl p-6 h-fit max-h-[80vh] overflow-y-auto"
        >
          <h2 className="text-xl font-semibold text-violet-400 mb-4">
            Saved Pitches
          </h2>
          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : pitches.length === 0 ? (
            <p className="text-gray-500">No pitches found</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {pitches.map((pitch) => (
                <li
                  key={pitch.id}
                  onClick={() => setSelectedPitch(pitch)}
                  className={`p-4 rounded-lg border ${
                    selectedPitch?.id === pitch.id
                      ? "border-pink-500 bg-[#1a1a1a]"
                      : "border-gray-700 hover:border-violet-500"
                  } cursor-pointer transition`}
                >
                  <h3 className="text-pink-400 font-semibold">
                    {pitch.business_name}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2">
                    {pitch.prompts}
                  </p>
                  <p className="text-gray-600 text-xs mt-1">
                    {new Date(pitch.created_at).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Selected Pitch */}
        {selectedPitch && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 bg-[#111] border border-gray-800 rounded-xl p-6 h-fit"
          >
            <h2 className="text-2xl font-bold text-violet-400 mb-4">
              {selectedPitch.business_name}
            </h2>
            <p className="text-gray-400 mb-6 whitespace-pre-wrap">
              {selectedPitch.response}
            </p>

            {selectedPitch.landing_page_code && (
              <div className="border border-gray-700 rounded-lg p-3 bg-[#1a1a1a] mb-6">
                <h3 className="text-lg font-semibold text-pink-400 mb-3">
                  Landing Page Preview
                </h3>
                <iframe
                  srcDoc={selectedPitch.landing_page_code}
                  title="Landing Page Preview"
                  className="w-full h-[300px] rounded-lg border border-gray-800"
                ></iframe>
              </div>
            )}

            <button
              onClick={exportPDF}
              className="bg-gradient-to-r from-violet-500 to-pink-500 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition"
            >
              <AiOutlineDownload /> Export as PDF
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
