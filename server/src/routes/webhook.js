import { Router } from "express";
import {
  handleWebhook,
  listenWebhook,
} from "../controllers/webhook-controller.js";

const router = Router();

router.get("/jamsrpay", listenWebhook);
router.post("/jamsrpay", handleWebhook);

export default router;
