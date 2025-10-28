import React, { useEffect, useState } from "react";
import { supabase } from "../Config/supabaseClient";
import { FiLogOut } from "react-icons/fi";

const Sidebar = () => {
  const [userData, setUserData] = useState(null);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("username, avatar_url")
          .eq("id", user.id)
          .single();
        setUserData(profile);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  return (
    <aside className="fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-black backdrop-blur-xl border-r border-pink-500/20 p-4 flex flex-col justify-between shadow-inner">
      <div>
        {/* User Info */}
        {userData && (
          <div className="flex flex-col items-center mb-8">
            <img
              src={userData.avatar_url || "https://via.placeholder.com/80"}
              alt="User Avatar"
              className="w-20 h-20 rounded-full border-2 border-pink-500/40 shadow-md"
            />
            <h2 className="mt-3 text-white font-semibold">{userData.username}</h2>
          </div>
        )}

        {/* Chat History */}
        <div>
          <h3 className="text-gray-400 mb-3 text-sm uppercase tracking-wide">Chat History</h3>
          <ul className="space-y-2 overflow-y-auto max-h-[50vh]">
            {chats.length > 0 ? (
              chats.map((chat, idx) => (
                <li
                  key={idx}
                  className="text-gray-300 bg-white/5 hover:bg-pink-500/10 transition px-3 py-2 rounded-lg text-sm cursor-pointer"
                >
                  {chat.title || `Chat ${idx + 1}`}
                </li>
              ))
            ) : (
              <p className="text-gray-500 text-sm italic">No chats yet</p>
            )}
          </ul>
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold py-2 rounded-lg hover:opacity-90 transition"
      >
        <FiLogOut /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;
