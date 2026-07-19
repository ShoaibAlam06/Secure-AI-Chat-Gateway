const express = require("express");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");

dotenv.config();   // <-- Move this here
console.log("API Key Loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO");

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});


const app = express();

app.use(express.json());

const auth = require("./middleware/auth");
const validate = require("./middleware/validate");

app.get("/", (req, res) => {
    res.send("Secure AI Chat Gateway Running");
});

app.post("/chat", auth, validate, async (req, res) => {

    try {

        const { message } = req.body;

        const response = await ai.models.generateContent({
            model: "gemini-flash-latest",
            contents: message,
        });

        const reply = response.text;

        const log = `
Time: ${new Date().toISOString()}
User: ${message}
AI: ${reply}
----------------------------------
`;

        fs.appendFileSync(
            path.join(__dirname, "logs", "requests.log"),
            log
        );

        res.json({
            success: true,
            response: reply,
        });

    } catch (error) {
    console.log("========== GEMINI ERROR ==========");
    console.dir(error, { depth: null });
    console.log("==================================");

    res.status(500).json({
        success: false,
        message: error.message || "Gemini API Error"
    });


    }

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});