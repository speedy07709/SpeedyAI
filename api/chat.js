
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Methode nicht erlaubt"
        });
    }

    const { message } = req.body || {};

    if (
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 2000
    ) {
        return res.status(400).json({
            error: "Ungültige Nachricht"
        });
    }

    try {
        const response = await client.responses.create({
            model: "gpt-6-luna",
            input: message.trim(),
            max_output_tokens: 500
        });

        return res.status(200).json({
            reply: response.output_text
        });
    } catch (error) {
        console.error("KI-Anfrage fehlgeschlagen");

        return res.status(500).json({
            error: "Die KI ist momentan nicht erreichbar."
        });
    }
}
