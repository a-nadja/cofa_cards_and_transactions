import type { Transaction } from "../../../types/types";

export function filterTransactionsByMinAmount(
    transactions: Transaction[],
    minAmount: number | null,
): Transaction[] {
    if (minAmount === null) {
        return transactions;
    }

    return transactions.filter((transaction) => transaction.amount >= minAmount);
}
