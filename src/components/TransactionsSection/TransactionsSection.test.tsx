import { render, screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import cards from "../../data/cards.json";
import { server } from "../../setupTests";
import { createQueryClientWrapper } from "../../test/testQueryClient";
import { TransactionsSection } from "./TransactionsSection";

const privateCardId = cards.find((card) => card.description === "Private Card")?.id;
const businessCardId = cards.find((card) => card.description === "Business Card")?.id;

if (!privateCardId || !businessCardId) {
  throw new Error("Required card fixtures are missing from src/data/cards.json");
}

test("should render loading feedback as status while transactions are loading", () => {
  render(<TransactionsSection activeCardId={privateCardId} amountFilter="" />, {
    wrapper: createQueryClientWrapper(),
  });

  expect(screen.getByRole("status")).toHaveTextContent("Loading transactions...");
  expect(screen.queryByRole("list", { name: "Transactions" })).not.toBeInTheDocument();
});

test("should render error feedback as alert when transactions request fails", async () => {
  server.use(
    http.get(`/api/cards/${privateCardId}/transactions`, () => {
      return HttpResponse.json({ message: "Request failed" }, { status: 500 });
    }),
  );

  render(<TransactionsSection activeCardId={privateCardId} amountFilter="" />, {
    wrapper: createQueryClientWrapper(),
  });

  expect(await screen.findByRole("alert")).toHaveTextContent("Unable to load data. Please try again.");
  expect(screen.queryByRole("list", { name: "Transactions" })).not.toBeInTheDocument();
});

test("should render empty feedback as status when filter hides all transactions", async () => {
  render(<TransactionsSection activeCardId={privateCardId} amountFilter="1000" />, {
    wrapper: createQueryClientWrapper(),
  });

  await waitFor(() => {
    expect(screen.getByRole("status")).toHaveTextContent("No transactions for this filter.");
  });
  expect(screen.queryByRole("list", { name: "Transactions" })).not.toBeInTheDocument();
});

test("should wire amount filter to visible transactions", async () => {
  render(<TransactionsSection activeCardId={businessCardId} amountFilter="100" />, {
    wrapper: createQueryClientWrapper(),
  });

  const transactionsList = await screen.findByRole("list", { name: "Transactions" });
  const listQueries = within(transactionsList);
  expect(listQueries.getByText("Smart Phone")).toBeInTheDocument();
  expect(listQueries.queryByText("T-Shirt")).not.toBeInTheDocument();
  expect(listQueries.queryByText("Chocolate Bar")).not.toBeInTheDocument();
  expect(listQueries.queryByText("Refund for Smart Phone")).not.toBeInTheDocument();
});
