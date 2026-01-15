import express from "express";
import { demoPayment } from "../controllers/paymentController.js";

const router = express.Router();

// DEMO PAYMENT (NO GATEWAY)
router.post("/demo-pay", demoPayment);

export default router;
