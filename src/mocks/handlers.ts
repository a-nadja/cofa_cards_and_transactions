import { delay, http, HttpResponse } from "msw";
import cardsData from "../data/cards.json";
import transactionsData from "../data/transactions.json";
import type { Card, Transaction, TransactionsByCardId } from "../types/types";

const NETWORK_DELAY_MS = 60;
const cards = cardsData as Card[];
const transactionsByCardId = transactionsData as TransactionsByCardId;

export const handlers = [
  http.get("/api/cards", async () => {
    await delay(NETWORK_DELAY_MS);
    return HttpResponse.json(cards.map((card) => ({ ...card })));
  }),

  http.get("/api/cards/:cardId/transactions", async ({ params }) => {
    await delay(NETWORK_DELAY_MS);

    const cardId = String(params.cardId);
    const transactions = transactionsByCardId[cardId];

    if (!transactions) {
      return HttpResponse.json({ message: `Card with id "${cardId}" was not found` }, { status: 404 });
    }

    return HttpResponse.json(transactions.map((transaction: Transaction) => ({ ...transaction })));
  }),
];
