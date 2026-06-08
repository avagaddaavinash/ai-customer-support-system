import { Router } from "express";
import { analyzeTicket } from "../controllers/gemini.js";

const router = Router();

router.post("/generate", analyzeTicket);

export default router;
