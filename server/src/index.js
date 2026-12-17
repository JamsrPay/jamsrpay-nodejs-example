import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";


import { connectDB } from "./db.js";
import { errorHandler } from "./middleware/errorHandler.js";

import healthRoutes from "./routes/health.js";
import paymentRoutes from "./routes/payments.js";
import webhookRoutes from "./routes/webhook.js";
import transactionRoutes from "./routes/transactions.js";

const app = express();

// Middleware
app.use(cors());
app.use(morgan("dev"));
// Verify signatures over the original bytes before JSON parsing.
app.use("/api/webhooks", express.raw({ type: "application/json" }), webhookRoutes);
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/transactions", transactionRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in environment");
  process.exit(1);
}

// Start server after DB connects
connectDB(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`✓ Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
