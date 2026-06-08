import { Router } from "express";
import { inputEmail } from "../controllers/userController.js";

const router = Router();

router.post('/login', inputEmail);

export default router;