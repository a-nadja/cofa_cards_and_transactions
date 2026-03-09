import { delay, http, HttpResponse } from "msw";
import cardsData from "../data/cards.json";
import type { Card } from "../types/types";

const NETWORK_DELAY_MS = 60;
const cards = cardsData as Card[];

export const handlers = [
  http.get("/api/cards", async () => {
    await delay(NETWORK_DELAY_MS);
    return HttpResponse.json(cards.map((card) => ({ ...card })));
  })
];
