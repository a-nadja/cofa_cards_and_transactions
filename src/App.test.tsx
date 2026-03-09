import { render, screen, waitFor, within } from "@testing-library/react";
import type { RenderOptions } from "@testing-library/react";
import { NuqsAdapter } from "nuqs/adapters/react";
import App from "./App";
import { createQueryClientWrapper } from "./test/testQueryClient";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import cards from "./data/cards.json";
import { server } from "./setupTests";

const privateCardId = cards.find((card) => card.description === "Private Card")?.id;
const businessCardId = cards.find((card) => card.description === "Business Card")?.id;

const renderApp = (options?: Omit<RenderOptions, "wrapper">) => {
  return render(
    <NuqsAdapter>
      <App />
    </NuqsAdapter>,
    {
      wrapper: createQueryClientWrapper(),
      ...options,
    },
  );
};

const findCardRadio = async (cardName: string) => {
  const cardsList = await screen.findByRole("group", { name: "Cards" });
  return within(cardsList).findByRole("radio", { name: new RegExp(cardName, "i") });
};

beforeEach(() => {
  window.history.replaceState(null, "", "/");
});

test("should render the headline and prompt before card is selected", async () => {
  renderApp();

  expect(screen.getByText("Cards & Transactions")).toBeInTheDocument();
  expect(screen.getByText("Select a card to see transactions.")).toBeInTheDocument();
  expect(screen.queryByRole("list", { name: "Transactions" })).not.toBeInTheDocument();

  expect(await findCardRadio("Private Card")).toBeInTheDocument();
  expect(await findCardRadio("Business Card")).toBeInTheDocument();
});

test("should show transactions for selected card", async () => {
  const user = userEvent.setup();
  renderApp();

  await user.click(await findCardRadio("Private Card"));

  expect(screen.queryByText("Select a card to see transactions.")).not.toBeInTheDocument();

  const transactionsList = await screen.findByRole("list", { name: "Transactions" });
  const listQueries = within(transactionsList);

  expect(listQueries.getByText("Food")).toBeInTheDocument();
  expect(listQueries.getByText("Snack")).toBeInTheDocument();
  expect(listQueries.getByText("Tickets")).toBeInTheDocument();
});

test("should filter visible transactions by entered amount", async () => {
  const user = userEvent.setup();
  renderApp();

  await user.click(await findCardRadio("Business Card"));
  await user.type(screen.getByRole("spinbutton", { name: "Amount Filter" }), "500");

  const transactionsList = await screen.findByRole("list", { name: "Transactions" });
  const listQueries = within(transactionsList);

  expect(listQueries.getByText("Smart Phone")).toBeInTheDocument();
  expect(listQueries.queryByText("T-Shirt")).not.toBeInTheDocument();
  expect(listQueries.queryByText("Chocolate Bar")).not.toBeInTheDocument();
  expect(listQueries.queryByText("Refund for Smart Phone")).not.toBeInTheDocument();
});

test("should reset amount filter when switching selected card", async () => {
  const user = userEvent.setup();
  renderApp();

  await user.click(await findCardRadio("Business Card"));
  const amountInput = screen.getByRole("spinbutton", { name: "Amount Filter" });
  await user.clear(amountInput);
  await user.type(amountInput, "500");

  expect(amountInput).toHaveValue(500);
  await waitFor(() => {
    expect(window.location.search).toContain(`card=${businessCardId}`);
    expect(window.location.search).toContain("amount=500");
  });

  await user.click(await findCardRadio("Private Card"));
  await waitFor(() => {
    expect(window.location.search).toContain(`card=${privateCardId}`);
    expect(window.location.search).not.toContain("amount=");
  });

  expect(screen.getByRole("spinbutton", { name: "Amount Filter" })).toHaveValue(null);
  expect(await screen.findByText("Food")).toBeInTheDocument();
  expect(screen.getByText("Snack")).toBeInTheDocument();
  expect(screen.getByText("Tickets")).toBeInTheDocument();
  expect(screen.queryByText("Smart Phone")).not.toBeInTheDocument();
});

test("should restore selected card from url query params after reload", async () => {
  window.history.replaceState(null, "", `/?card=${businessCardId}`);
  renderApp();

  await waitFor(() => {
    expect(screen.getByRole("radio", { name: /business card/i })).toBeChecked();
  });
  expect(await screen.findByRole("list", { name: "Transactions" })).toBeInTheDocument();
  expect(screen.queryByText("Select a card to see transactions.")).not.toBeInTheDocument();
});

test("should show cards loading error as alert when cards request fails", async () => {
  server.use(
    http.get("/api/cards", () => {
      return HttpResponse.json({ message: "Cards request failed" }, { status: 500 });
    }),
  );

  renderApp();

  const errorFeedback = await screen.findByRole("alert");
  expect(errorFeedback).toHaveTextContent("Unable to load data. Please try again.");
  expect(screen.queryByRole("group", { name: "Cards" })).not.toBeInTheDocument();
  expect(screen.getByText("Select a card to see transactions.")).toBeInTheDocument();
});

test("should show transactions loading error as alert when transactions request fails", async () => {
  const user = userEvent.setup();
  server.use(
    http.get(`/api/cards/${privateCardId}/transactions`, () => {
      return HttpResponse.json({ message: "Transactions request failed" }, { status: 500 });
    }),
  );

  renderApp();
  await user.click(await findCardRadio("Private Card"));

  const errorFeedback = await screen.findByRole("alert");
  expect(errorFeedback).toHaveTextContent("Unable to load data. Please try again.");
  expect(screen.queryByRole("list", { name: "Transactions" })).not.toBeInTheDocument();
});
