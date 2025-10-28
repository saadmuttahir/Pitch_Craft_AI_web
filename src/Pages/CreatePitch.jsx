import React, { useState, useRef, useEffect } from "react";
import { supabase } from "../Config/supabaseClient"; // Supabase client
import { auth } from "../Config/Firebase"; // Firebase auth

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export default function Home() {
  const [businessName, setBusinessName] = useState("");
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPreviewMap, setShowPreviewMap] = useState({});
  const scrollRef = useRef(null);

  const handleGenerate = async () => {
    if (!businessName.trim()) return;
    setLoading(true);

    const prompt = `
You are a creative business consultant AI. 
Generate a detailed business plan for: "${businessName}".
Respond in a professional and engaging tone.

Include all sections clearly labeled and formatted with "•" as points:
1. Tagline (short, catchy )
2. Elevator Pitch
3. Key Problems
4. Solutions
5. Profit (World + Pakistan)
6. Market Research
7. Target Audience
8. Business Plan
9. Investment Plan
10. Legal Requirements
11. Branding
12. Marketing
13. Team & Skills
14. Risk Management

After the plan, generate:
- A one-page responsive HTML (Tailwind-based) landing page with:
  - Navbar (Home, Services, Resources, Order, Contact)
  - Hero section with AI-generated business image (use any website for image or AI generated)
  - Services (3 cards)
  - Resources section
  - Order section
  - Contact section
  - Footer
`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );

      const data = await res.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No AI response.";

      const [planPart, codePart] = text.split("<!DOCTYPE html>");
      const cleanCode = codePart
        ? "<!DOCTYPE html>" + codePart.trim()
        : "⚠️ Landing page not generated.";

      // Add latest on top
      setResponses((prev) => [
        {
          id: Date.now(), // unique id for mapping preview
          title: businessName,
          content: planPart.trim(),
          landingCode: cleanCode,
        },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
      setResponses((prev) => [
        {
          id: Date.now(),
          title: businessName,
          content: "❌ Error connecting to AI API.",
          landingCode: "",
        },
        ...prev,
      ]);
    } finally {
      setBusinessName("");
      setLoading(false);
    }
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert("✅ Landing page code copied!");
  };

  const togglePreview = (id) => {
    setShowPreviewMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const saveToDashboard = async (res) => {
    try {
      const user = auth.currentUser;
      if (!user) {
        alert("⚠️ You must be logged in to save.");
        return;
      }

      const { uid } = user;

      const { error } = await supabase.from("user_pitches").insert([
        {
          business_name: res.title,
          response: res.content,
          landing_page_code: res.landingCode,
          
          firebaseuid: uid,
          created_at: new Date().toISOString(),
        },
      ]);

      if (error) {
        console.error(error);
        alert("❌ Error saving to dashboard: " + error.message);
      } else {
        alert("✅ Saved to dashboard successfully!");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Unexpected error saving to dashboard.");
    }
  };

  // Auto-scroll to top when new response added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [responses]);

  return (
    <div
      className="min-h-screen bg-black text-white font-[Poppins] md:ml-64 pt-20 px-4"
      style={{ scrollBehavior: "smooth" }}
    >
      {/* Input Section */}
      <section id="home" className="text-center mt-16 mb-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent mb-4">
          PitchCraft AI — Build Your Dream Startup 🚀
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Enter your business idea below and let AI generate a complete business
          plan and one-page landing website for it.
        </p>

        <div className="max-w-xl mx-auto mt-6">
          <input
            type="text"
            placeholder="Enter your business idea..."
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-pink-500/40 bg-black/60 text-center placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:outline-none"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-3 py-3 bg-gradient-to-r from-violet-500 to-pink-500 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Business Plan"}
          </button>
        </div>
      </section>

      {/* AI Responses + Landing Pages */}
      <div ref={scrollRef} className="flex flex-col gap-8 w-full max-w-5xl mx-auto mt-10">
        {responses.map((res) => (
          <div key={res.id} className="bg-white text-black rounded-xl p-6 shadow-lg border border-blue-400/40">
            {/* Response */}
            <h2 className="text-2xl font-bold text-blue-600 mb-4">{res.title}</h2>
            <div className="space-y-2 text-gray-800 leading-relaxed text-sm">
              {res.content
                .replace(/\*/g, "•")
                .split("\n")
                .map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
            </div>

            {/* Landing Page */}
            {res.landingCode && (
              <div className="bg-white/10 border border-pink-500/30 mt-6 p-6 rounded-lg">
                <h3 className="text-center text-3xl font-bold mb-4 text-pink-400">
                  AI-Generated Landing Page
                </h3>

                <div className="flex justify-center gap-4 mb-4">
                  <button
                    onClick={() => copyCode(res.landingCode)}
                    className="px-4 py-2 bg-pink-500 hover:bg-pink-600 rounded-lg text-white font-semibold"
                  >
                    📋 Copy Code
                  </button>
                  <button
                    onClick={() => togglePreview(res.id)}
                    className="px-4 py-2 bg-violet-500 hover:bg-violet-600 rounded-lg text-white font-semibold"
                  >
                    {showPreviewMap[res.id] ? "Hide Preview" : "Show Preview"}
                  </button>
                  <button
                    onClick={() => saveToDashboard(res)}
                    className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white font-semibold"
                  >
                    💾 Save to Dashboard
                  </button>
                </div>

                {showPreviewMap[res.id] ? (
                  <iframe
                    srcDoc={res.landingCode}
                    className="w-full h-[700px] rounded-lg border border-pink-500/40"
                    title="Landing Page Preview"
                  />
                ) : (
                  <pre className="whitespace-pre-wrap text-gray-200 text-xs p-3 bg-black/50 rounded-lg overflow-auto">
                    {res.landingCode}
                  </pre>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
