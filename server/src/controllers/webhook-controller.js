import Transaction from "../models/transaction.js";
import { processDelivery } from "../lib/checkout.mjs";

export function listenWebhook(req, res) {
  res.json({ message: "Listening for JamsrPay webhooks" });
}

export async function handleWebhook(req, res) {
  if (!Buffer.isBuffer(req.body)) return res.sendStatus(400);
  try {
    const status = await processDelivery(
      req.body,
      new Headers(req.headers),
      (intentId) => Transaction.findOne({ intentId }).exec(),
      async (order, invoiceId) => {
        await Transaction.updateOne(
          { id: order.id, status: "PENDING" },
          { $set: { status: "COMPLETED", invoiceId } }
        );
      }
    );
    return res.sendStatus(status);
  } catch {
    return res.sendStatus(500);
  }
}
