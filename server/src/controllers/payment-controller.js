import { openCheckout, validAmount } from "../lib/checkout.mjs";
import Transaction from "../models/transaction.js";

export async function createPayment(data) {
  const amount = data?.amount;
  if (!validAmount(amount)) {
    return { success: false, message: "Enter a positive USD amount with up to two decimals." };
  }
  try {
    const order = await Transaction.create({ amount });
    const intent = await openCheckout(order);
    order.intentId = intent.id;
    order.storeId = intent.storeId;
    await order.save();
    return { success: true, paymentUrl: intent.checkoutUrl };
  } catch {
    return { success: false, message: "Could not open sandbox checkout." };
  }
}
