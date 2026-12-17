# JamsrPay checkout with Node.js and React

Use React to collect an order amount, Express to create a hosted checkout, and Mongoose to record verified payments in MongoDB. This sandbox example uses the [official JavaScript SDK](https://github.com/JamsrPay/sdks/tree/main/packages/typescript).

[Developer guides](https://docs.jamsrpay.com/integrations) · [Sandbox dashboard](https://sandbox.jamsrpay.com/) · [API reference](https://docs.jamsrpay.com/api/overview) · [Source guide](#source-guide)

## How it works

1. **Create an order.** The server saves a `PENDING` order and sends its ID and USD price to JamsrPay.
2. **Open checkout.** The customer chooses a cryptocurrency and network, then pays the invoice on JamsrPay.
3. **Verify payment.** The server verifies the signed `invoice.paid` event, retrieves the invoice, and checks the store, intent, order ID, price, and crypto amounts before updating the order once.

> [!IMPORTANT]
> Use only test funds. This demo accepts user-entered amounts and shows transactions without authentication. Keep it private. For a storefront, calculate prices on the server and restrict order access to the customer who placed the order.

## Prerequisites

- [Node.js](https://nodejs.org/) 22 and [pnpm](https://pnpm.io/installation) 10.
- A dedicated [MongoDB](https://www.mongodb.com/try/download/community) database, running locally or on Atlas.
- A [JamsrPay sandbox store](https://docs.jamsrpay.com/onboarding) with an [enabled test network](https://docs.jamsrpay.com/accepted-currencies).
- A public HTTPS endpoint for webhooks. The local example below uses [ngrok](https://ngrok.com/download).

## Install and run the tests

```sh
git clone https://github.com/JamsrPay/jamsrpay-nodejs-example.git
cd jamsrpay-nodejs-example
cd server
pnpm install --frozen-lockfile
cp -n .env.example .env
node --test test/*.mjs
```

The tests use simulated API responses and signed payloads. You can run them before configuring credentials or starting the database.

## Configure the sandbox

Edit `server/.env` using the [environment template](server/.env.example). Keep both secrets on the server and out of version control.

| Variable | Value |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. The default uses the local `jamsrpay_demo` database. |
| `PORT` | Express port. Keep `4000` to match the [Vite proxy](client/vite.config.js). |
| `JAMSRPAY_API_KEY` | [Create a sandbox API key](https://docs.jamsrpay.com/api-keys) for your store. |
| `JAMSRPAY_WEBHOOK_SECRET` | Signing secret from the webhook you register below. |
| `JAMSRPAY_REDIRECT_URL` | Optional HTTPS return URL for your app’s `/transactions` page. Leave blank for local testing. |

### Register the webhook

To use ngrok, save the following as `webhook.yml` in a separate working directory. This [traffic policy](https://ngrok.com/docs/traffic-policy/actions/custom-response) blocks other paths and methods.

```yaml
on_http_request:
  - expressions:
      - "req.url.path != '/api/webhooks/jamsrpay' || req.method != 'POST'"
    actions:
      - type: custom-response
        config:
          status_code: 404
          body: "Not found"
```

Start the authenticated ngrok agent in that directory and leave it running.

```sh
ngrok http 4000 --traffic-policy-file webhook.yml
```

1. Copy the forwarding HTTPS origin and append `/api/webhooks/jamsrpay`. For example, `https://your-domain.ngrok.app/api/webhooks/jamsrpay`.
2. [Create a webhook](https://docs.jamsrpay.com/webhook-setup) in the same sandbox store, enter the full URL, and select `invoice.paid`.
3. Copy the webhook signing secret into `JAMSRPAY_WEBHOOK_SECRET`. Restart the server whenever you change `server/.env`.

## Run the application

### Start the Express server

With MongoDB available, run the following in `server/`.

```sh
pnpm dev
```

Check [the health endpoint](http://localhost:4000/api/health). A running server returns `"status": "ok"`.

### Start the React client

In a second terminal, run these commands from the repository root. Vite forwards `/api` requests to Express.

```sh
cd client
pnpm install --frozen-lockfile
pnpm dev
```

## Make a test payment

1. Open [the payment form](http://localhost:5173) and submit **12 USD**.
2. Choose an enabled test asset and network. [Send the exact amount](https://docs.jamsrpay.com/test-payment) displayed on the invoice. If you use TRON Nile, the [Nile faucet](https://nileex.io/join/getJoinPage) provides test TRX. Check that you also have the token requested by the invoice.
3. Refresh [Transactions](http://localhost:5173/transactions). Expect `COMPLETED` after the server verifies a fully paid invoice with no additional status. A browser redirect alone leaves the order unchanged.

### If an order stays pending

| What you see | What to check |
| --- | --- |
| No webhook arrives | Check the forwarding URL, route, and `invoice.paid` subscription. Update the dashboard if the tunnel URL changes. |
| The webhook returns `400` | Check the signing secret and ensure middleware preserves the raw request body. |
| The webhook returns `409` | [Compare the invoice](https://docs.jamsrpay.com/payment-verification) with the saved order and payment amounts. |
| A partial, expired, manual, or excess payment | Review the [invoice status](https://docs.jamsrpay.com/lifecycle). These cases stay pending in this demo. |

The demo has no background reconciliation worker. Investigate missed events before requesting another payment.

## Source guide

| File | What to look for |
| --- | --- |
| [React payment form](client/src/components/PaymentForm.jsx) | Submit the amount and open hosted checkout. |
| [Payment controller](server/src/controllers/payment-controller.js) | Create the order and save the payment intent and store IDs. |
| [Express middleware](server/src/index.js) | Preserve raw webhook bytes before JSON parsing. |
| [Webhook controller](server/src/controllers/webhook-controller.js) | Update a pending order in MongoDB. |
| [JamsrPay integration](server/src/lib/checkout.mjs) | SDK setup, idempotency keys, signature verification, and amount checks. |
| [Checkout tests](server/test/checkout.test.mjs) | Valid payments, changed payloads, and mismatched orders. |

## Support

[Open a GitHub issue](https://github.com/JamsrPay/jamsrpay-nodejs-example/issues) with the steps to reproduce the problem and your Node.js version. Remove secrets, checkout URLs, and customer details from logs and screenshots.
