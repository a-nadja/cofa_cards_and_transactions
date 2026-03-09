import type { Card, Transaction } from "../types/types";

const API_BASE_URL = "/api";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}

export const httpDataApi = {
  getCards() {
    return getJson<Card[]>("/cards");
  },

  getTransactionsByCardId(cardId: string) {
    return getJson<Transaction[]>(`/cards/${encodeURIComponent(cardId)}/transactions`);
  },
};
