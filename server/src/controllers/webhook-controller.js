import Transaction from "../models/transaction.js";
import { Jamsrpay } from "../lib/jamsrpay.js";
import { coerce, literal, object, string } from "zod";

// ✅ Zod validator
const bodyValidator = object({
  input_amount: coerce.number().positive(),
  input_currency: literal("USD"),
  invoice_id: string().min(1, "Invoice Id is required"),
  paid_amount: coerce.number().positive(),
  payment_currency: literal("TRX"),
  status: literal("Settled"),
  merchant_order_id: string().min(1, "Merchant Id is required"),
});

// GET: Just to check if webhook is alive
export const listenWebhook = async (req, res) => {
  return res.json({ message: "Listening for Jamsrpay webhook" });
};

// POST: Jamsrpay webhook
export const handleWebhook = async (req, res) => {
  try {
    const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
    if (!WEBHOOK_SECRET) {
      throw new Error("WEBHOOK_SECRET is not set in env");
    }

    const receivedSignature = req.headers["x-jamsrpay-signature"];
    const receivedTimestamp = req.headers["x-jamsrpay-timestamp"];
    const reqPayload = req.body;

    // Validate required headers
    if (!receivedSignature || !receivedTimestamp) {
      return res
        .status(400)
        .json({ message: "Missing Signature or Timestamp" });
    }

    // Validate body
    const parsedData = bodyValidator.parse(reqPayload);

    // Verify signature
    const isSignatureValid = Jamsrpay.verifySignature(
      reqPayload,
      receivedSignature,
      WEBHOOK_SECRET
    );
    if (!isSignatureValid) {
      return res.status(401).json({ message: "Signature Mismatched" });
    }

    const { input_amount, input_currency, merchant_order_id, status } =
      parsedData;

    // Find transaction
    const transaction = await Transaction.findOne({ id: merchant_order_id });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Validate amount
    if (Number(transaction.amount) !== Number(input_amount)) {
      return res.status(400).json({ message: "Amount does not match" });
    }

    // Validate currency
    if (input_currency !== "USD") {
      return res.status(400).json({ message: "Currency does not match" });
    }

    // Update status if settled
    if (status === "Settled") {
      await Transaction.findOneAndUpdate(
        { id: merchant_order_id },
        { status: "COMPLETED" },
        { new: true }
      );
    }

    return res.json({ message: "Success" });
  } catch (err) {
    console.error("Webhook error:", err);
    return res.status(500).json({
      message: err instanceof Error ? err.message : "Something went wrong",
    });
  }
};
