# JamsrPay Integration in MERN Stack (React + Node.js + MongoDB)

This template helps you quickly set up and configure **JamsrPay** with:

- **Frontend** → React (Vite) + Tailwind v4 + Jamsr UI
- **Backend** → Node.js (Express) + MongoDB (Mongoose)
- **Payments** → JamsrPay Integration (create payments, webhooks, transactions API)

---

## ⚡ Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (local or Atlas)
- [ngrok](https://ngrok.com/) (for webhook testing)
- Package manager: `npm` | `pnpm` | `yarn`

---

# 🎨 Frontend Setup

## Installation Dependencies

```sh
pnpm install
# or
npm install
```

## Run the Frontend

```sh
pnpm dev
# or
npm run dev
```

Frontend will be running at: `http://localhost:5173`

# 🖥️ Backend Setup (Node.js + Express + MongoDB)

## Installation

```sh
pnpm install
# or
npm install
```

**Configure Environment Variables**
Create a `.env` file inside `server/` and add the neccessary values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/jamsrpay
API_KEY=your-jamsrpay-api-key
WEBHOOK_SECRET=your-webhook-secret
```

## Run the Server

```sh
pnpm dev
# or
npm run dev
```

Server should be running at: `http://localhost:4000`

**Ngrok Setup (For Local Webhook Testing)**

Create Webhook on JamsrPay https://sandbox.jamsrpay.com

If you need to test webhooks locally, install and run ngrok: https://ngrok.com/downloads/mac-os

Start ngrok to expose your local server:

```sh
ngrok http 4000
```

Forwarding https://xxxx.ngrok.io -> http://localhost:4000

Paste this into JamsrPay webhook settings: `https://xxxx.ngrok.io/api/webhooks/jamsrpay`

**Test Coin (TRX Nile)** 
https://nileex.io/join/getJoinPage

## Support

For any issues, visit the JamsrPay GitHub repository or contact support.
