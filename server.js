import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": process.env.GEMINI_API_KEY,
                },
                body: JSON.stringify({
                    contents: req.body.contents,
                }),
            }
        );

        const data = await response.json();

        //
        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error?.message || "Gemini API failed",
            });
        }


        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Backend failed" });
    }
});

app.listen(5000, () => {
    console.log("✅ Backend running at http://localhost:5000");
});
