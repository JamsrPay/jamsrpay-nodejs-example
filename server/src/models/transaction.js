import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      default: () => new mongoose.Types.UUID().toString(),
      unique: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    intentId: { type: String, unique: true, sparse: true },
    storeId: String,
    invoiceId: { type: String, unique: true, sparse: true },
    status: {
      type: String,
      enum: ["PENDING", "COMPLETED", "FAILED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Transaction ||
  mongoose.model("Transaction", TransactionSchema);
