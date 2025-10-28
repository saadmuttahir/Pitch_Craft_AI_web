import React, { useState } from "react";
import { AiOutlineCopy } from "react-icons/ai";
import { motion } from "framer-motion";

const LandingPage = ({ businessData }) => {
  const [showPreview, setShowPreview] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(businessData.code);
    alert("✅ Code copied to clipboard!");
  };

  return (
    <div className="mt-8 bg-gray-900/50 p-6 rounded-2xl border border-violet-500/20 shadow-lg">
      {/* Header */}
      <motion.h2
        className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-pink-500 mb-4"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {businessData.name}
      </motion.h2>

      {/* Basic Info */}
      <p className="text-gray-300 italic mb-4">"{businessData.tagline}"</p>
      <img
        src={businessData.image}
        alt="business"
        className="w-full h-64 object-cover rounded-xl mb-6 border border-violet-500/20"
        onError={(e) => {
          e.target.src = `https://source.unsplash.com/1600x900/?${businessData.name},business`;
        }}
      />

      {/* Business Details */}
      <div className="space-y-3 text-gray-200 leading-relaxed">
        <p><b>🚀 Elevator Pitch:</b> {businessData.elevatorPitch}</p>
        <p><b>⚠️ Problems:</b> {businessData.problems}</p>
        <p><b>💡 Solutions:</b> {businessData.solutions}</p>
        <p><b>📊 Profit (World & Pakistan):</b> {businessData.profit}</p>
        <p><b>🔍 Market Research:</b> {businessData.marketResearch}</p>
        <p><b>🎯 Target Audience:</b> {businessData.targetAudience}</p>
        <p><b>📝 Business Plan:</b> {businessData.businessPlan}</p>
        <p><b>💰 Capital Investment:</b> {businessData.capitalInvestment}</p>
        <p><b>⚖️ Legal Requirements:</b> {businessData.legalRequirements}</p>
        <p><b>🏷️ Branding:</b> {businessData.branding}</p>
        <p><b>📣 Marketing Strategy:</b> {businessData.marketingStrategy}</p>
        <p><b>👥 Team & Skills:</b> {businessData.team}</p>
        <p><b>🧯 Risk Management:</b> {businessData.risks}</p>
      </div>

      {/* Code Section */}
      <div className="mt-10 bg-gray-950/80 p-4 rounded-xl relative border border-gray-700">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-2 bg-violet-600 hover:bg-pink-500 transition rounded-lg"
        >
          <AiOutlineCopy size={18} />
        </button>
        <pre className="whitespace-pre-wrap text-sm text-gray-300 overflow-x-auto">
          {businessData.code}
        </pre>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6 justify-center">
        <button
          onClick={() => setShowPreview(true)}
          className="bg-gradient-to-r from-violet-600 to-pink-600 px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
        >
          Preview
        </button>

        {showPreview && (
          <button
            onClick={() => setShowPreview(false)}
            className="bg-gray-700 px-5 py-2 rounded-xl font-semibold hover:bg-gray-600"
          >
            Exit Preview
          </button>
        )}
      </div>

      {/* Preview Section */}
      {showPreview && (
        <div className="mt-6 bg-white rounded-xl overflow-hidden">
          <iframe
            title="Landing Page Preview"
            srcDoc={businessData.code}
            className="w-full h-[700px] border-none"
          />
        </div>
      )}
    </div>
  );
};

export default LandingPage;
