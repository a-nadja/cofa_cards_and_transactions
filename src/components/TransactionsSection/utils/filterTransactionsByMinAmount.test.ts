import type { Transaction } from "../../../types/types";
import { filterTransactionsByMinAmount } from "./filterTransactionsByMinAmount";

const transactionsFixture: Transaction[] = [
  { id: "tx-1", description: "Coffee", amount: 10 },
  { id: "tx-2", description: "Groceries", amount: 100 },
  { id: "tx-3", description: "Rent", amount: 1200 },
  { id: "tx-4", description: "Refund", amount: -50 },
];

test("should return original transactions when filter is null", () => {
  expect(filterTransactionsByMinAmount(transactionsFixture, null)).toEqual(transactionsFixture);
});

test("should keep only transactions with amount greater than or equal to minimum", () => {
  expect(filterTransactionsByMinAmount(transactionsFixture, 100)).toEqual([
    { id: "tx-2", description: "Groceries", amount: 100 },
    { id: "tx-3", description: "Rent", amount: 1200 },
  ]);
});

test("should return empty list when no transaction matches the minimum", () => {
  expect(filterTransactionsByMinAmount(transactionsFixture, 5000)).toEqual([]);
});
