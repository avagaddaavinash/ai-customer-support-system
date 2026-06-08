import { Router } from "express";
import { tickets } from "../controllers/ticketGeneration.js";

const router = Router();

router.post('/tickets', tickets);

export default router;