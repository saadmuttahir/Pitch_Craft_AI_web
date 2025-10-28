const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true }); // allow all origins
const axios = require("axios");
require("dotenv").config(); // read .env

admin.initializeApp();

exports.generateAIResponse = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      const { prompt } = req.body;
      if (!prompt) return res.status(400).json({ error: "Prompt is required" });

      const apiKey = process.env.GOOGLE_API_KEY;
      const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateText",
        { prompt: [{ role: "user", content: prompt }], temperature: 0.7, maxOutputTokens: 500 },
        { headers: { Authorization: `Bearer ${apiKey}` } }
      );

      const aiText = response.data?.candidates?.[0]?.content || "⚠️ No response from AI";
      res.status(200).json({ aiText });

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Something went wrong" });
    }
  });
});
