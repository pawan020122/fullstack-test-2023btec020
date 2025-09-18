import express from "express";
import { sendMessage } from "../controllers/messageControllers.js";

const router = express.Router();

// 📩 POST: Save + send email
router.post("/send", sendMessage);


export default router;
