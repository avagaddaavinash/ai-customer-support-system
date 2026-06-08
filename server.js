import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dns from "dns";
import ticketRouter from "./routes/tickets.js"
import loginRouter from "./routes/login.js";
import geminiRouter from "./routes/geminiAi.js";
import pool from "./config/db.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/user', loginRouter);
app.use('/gemini', geminiRouter);
app.use('/generate', ticketRouter);

const startServer = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log('PostgreSQL Connected');

    } catch (err) {
        console.error('Database connection failed:', err);
    }
};

startServer();

app.listen(3000, () => {
    console.log('App running on port 3000');
});