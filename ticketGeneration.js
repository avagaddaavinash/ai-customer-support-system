import pool from "../config/db.js";
import { analyzeTicket } from "./gemini.js";



function generateTicketNumber() {
    const year = new Date().getFullYear();

    const randomNumber = Math.floor(1000 + Math.random() * 9000);

    return `TICK-${year}-${randomNumber}`;
}





export const tickets = async (req, res) => {
    try {
        const { description, category } = req.body;

        if (!description || !category) {
            return res.status(401).send("all fields are required");
        }

        const ticketNumber = generateTicketNumber();
        const aiAnalysis = await analyzeTicket(description, category);

        const result = await pool.query(
            `INSERT INTO tickets
            (ticket_number, description, category,ai_analysis)
            VALUES ($1, $2, $3,$4)
            RETURNING *`,
            [ticketNumber, description, category, aiAnalysis]
        );

        return res.status(201).json({
            success: true,
            ticket: result.rows[0]
        });


    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}