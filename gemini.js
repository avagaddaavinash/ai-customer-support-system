import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const client = new GoogleGenAI({
    apiKey: process.env.GEMINI_AI
});

export const analyzeTicket = async (description, category) => {
    const interaction = await client.interactions.create({
        model: "gemini-2.5-flash",
        input: `
        Analyze this support ticket:

        Category: ${category}
        Description: ${description}

        Return:
        - Priority
        - Department
        - Resolution
        `
    });

    return interaction.output_text;
};