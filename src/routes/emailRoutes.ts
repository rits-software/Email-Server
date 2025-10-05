import { Router } from "express";
import { sendContactMessage } from "../controllers/emailController";

const router = Router();
router.post("/send", sendContactMessage);
export default router;
