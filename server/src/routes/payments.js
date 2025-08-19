import { Router } from "express";
import { createPayment } from "../controllers/payment-controller.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const result = await createPayment(req.body);
    res.json(result);
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

export default router;
