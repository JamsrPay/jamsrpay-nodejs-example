import crypto from "crypto";

export class Jamsrpay {
  constructor(config) {
    const { ENVIRONMENT, API_KEY } = config;
    this.ENVIRONMENT = ENVIRONMENT;
    this.API_KEY = API_KEY;
  }

  getApiBaseUrl() {
    return this.ENVIRONMENT === "test"
      ? "https://api-sandbox.jamsrpay.com/web"
      : "https://api.jamsrpay.com/web";
  }

  getAppBaseUrl() {
    return this.ENVIRONMENT === "test"
      ? "https://sandbox.jamsrpay.com"
      : "https://jamsrpay.com";
  }

  getCreatePaymentUrl() {
    return `${this.getApiBaseUrl()}/payments`;
  }

  getPaymentUrl(id) {
    return `${this.getAppBaseUrl()}/payments/${id}`;
  }

  async createInvoice(input) {
    const { amount, orderId, successUrl, cancelUrl } = input;
    const url = this.getCreatePaymentUrl();
    const payload = {
      amount,
      currency: "USD",
      orderId,
      successUrl,
      cancelUrl,
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.API_KEY,
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message ?? "Something went wrong creating payment");
    }

    const data = await response.json();
    const { id } = data;
    return { id, paymentUrl: this.getPaymentUrl(id) };
  }

  // --- Webhook utilities ---
  static generateSignature(payload, secretKey) {
    const hmac = crypto.createHmac("sha256", secretKey);
    hmac.update(JSON.stringify(payload));
    return hmac.digest("hex");
  }

  static verifySignature(payload, receivedSignature, secretKey) {
    const generatedSignature = this.generateSignature(payload, secretKey);
    console.log("generatedSignature:", generatedSignature);
    console.log("receivedSignature:", receivedSignature);

    return crypto.timingSafeEqual(
      Buffer.from(receivedSignature),
      Buffer.from(generatedSignature)
    );
  }
}
