import api from "./client";

export async function fetchTransactions() {
  try {
    const res = await api.get("/transactions");
    return res;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return [];
  }
}
