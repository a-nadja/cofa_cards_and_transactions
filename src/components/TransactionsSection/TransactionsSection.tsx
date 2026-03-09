import { useMemo } from "react";
import { Feedback } from "../Feedback/Feedback";
import { getCardAccentStyle } from "../../utils/getCardAccent";
import { TransactionList } from "./components/TransactionList/TransactionList";
import { useTransactions } from "./hooks/useTransactions";
import { filterTransactionsByMinAmount } from "./utils/filterTransactionsByMinAmount";
import { parseMinAmount } from "./utils/parseMinAmount";

type TransactionsSectionProps = {
  activeCardId: string;
  amountFilter: string;
};

type FeedbackState = {
  message: string;
  isError?: boolean;
} | null;

export const TransactionsSection = ({ activeCardId, amountFilter }: TransactionsSectionProps) => {
  const { transactions, isLoading, error } = useTransactions(activeCardId);

  const minAmount = useMemo(() => parseMinAmount(amountFilter), [amountFilter]);
  const visibleTransactions = useMemo(() => filterTransactionsByMinAmount(transactions, minAmount), [transactions, minAmount]);

  let feedback: FeedbackState = null;

  if (isLoading) {
    feedback = { message: "Loading transactions..." };
  } else if (error) {
    feedback = { message: "Unable to load data. Please try again.", isError: true };
  } else if (visibleTransactions.length === 0) {
    feedback = { message: "No transactions for this filter." };
  }

  if (feedback) {
    return <Feedback message={feedback.message} isError={feedback.isError} />;
  }

  return <TransactionList transactions={visibleTransactions} accentStyle={getCardAccentStyle(activeCardId)} />;
};
