"use server";

import { Jamsrpay } from "../lib/jamsrpay.js";
import Transaction from "../models/transaction.js";
import mongoose from "mongoose";

export const createPayment = async (data) => {
  try {
    const { amount } = data;
    const ENVIRONMENT = "test"; // test or live
    const API_KEY = process.env.API_KEY;
    if (!API_KEY) {
      throw new Error("API_KEY is not set in env");
    }

    const jamsrpay = new Jamsrpay({ API_KEY, ENVIRONMENT });

    // 1. Connect to DB if not already connected
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI);
    }

    // 2. Create a transaction in MongoDB
    const transaction = await Transaction.create({ amount });
    console.log(`Transaction created with id ${transaction.id}`);

    // 3. Create invoice with Jamsrpay
    const { id, paymentUrl } = await jamsrpay.createInvoice({
      amount,
      orderId: transaction.id,
      cancelUrl: "http://localhost:5173",
      successUrl: "http://localhost:5173/transactions",
    });
    console.log(`Invoice created with id ${id}`);
    console.log(`Invoice created with url ${paymentUrl}`);

    return {
      id,
      paymentUrl,
      success: true,
      message: "Payment has been created",
    };
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : "Something went wrong",
    };
  }
};
