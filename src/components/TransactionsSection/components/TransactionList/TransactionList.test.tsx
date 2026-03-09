import { render, screen } from "@testing-library/react";
import type { Transaction } from "../../../../types/types";
import { getAccentStyle } from "../../../../utils/getCardAccent";
import { TransactionList } from "./TransactionList";

const defaultAccentStyle = getAccentStyle("#dbeafe");

test("should render empty transactions list when there are no transactions", () => {
  render(<TransactionList transactions={[]} accentStyle={defaultAccentStyle} />);

  const list = screen.getByRole("list", { name: "Transactions" });
  const items = screen.queryAllByRole("listitem");

  expect(list).toBeInTheDocument();
  expect(items).toHaveLength(0);
});

test("should render all transactions with description and formatted amount", () => {
  const transactions: Transaction[] = [
    { id: "tx-1", description: "Coffee", amount: 12.5 },
    { id: "tx-2", description: "Salary", amount: 1500 },
  ];

  render(<TransactionList transactions={transactions} accentStyle={defaultAccentStyle} />);

  expect(screen.getByText("Coffee")).toBeInTheDocument();
  expect(screen.getByText("Salary")).toBeInTheDocument();
  expect(screen.getByText("12,50€")).toBeInTheDocument();
  expect(screen.getByText("1.500,00€")).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("should render negative amounts with minus sign", () => {
  const transactions: Transaction[] = [{ id: "tx-1", description: "Refund", amount: -42 }];

  render(<TransactionList transactions={transactions} accentStyle={defaultAccentStyle} />);

  expect(screen.getByText("-42,00€")).toBeInTheDocument();
});

test("should expose the card accent on the transactions list", () => {
  render(<TransactionList transactions={[]} accentStyle={getAccentStyle("#dcfce7")} />);

  expect(screen.getByRole("list", { name: "Transactions" })).toHaveStyle("--card-accent-bg: #dcfce7");
});
