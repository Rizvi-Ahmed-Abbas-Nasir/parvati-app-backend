import express from "express";
import { sendSosEmail } from "../controllers/sosController.js";

const router = express.Router();

router.post("/send", sendSosEmail);

export default router;
