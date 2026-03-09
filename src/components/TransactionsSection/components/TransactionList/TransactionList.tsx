import type { Transaction } from "../../../../types/types";
import type { CardAccentStyle } from "../../../../utils/getCardAccent";
import styles from "./TransactionList.module.css";

type TransactionListProps = {
  accentStyle: CardAccentStyle;
  transactions: Transaction[];
};

const amountFormatter = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const TransactionList = ({ transactions, accentStyle }: TransactionListProps) => {
  return (
    <ul className={styles.transactionsList} aria-label="Transactions" style={accentStyle}>
      {transactions.map((transaction) => (
        <li key={transaction.id} className={styles.transactionRow}>
          <span>{transaction.description}</span>
          <span>{amountFormatter.format(transaction.amount)}€</span>
        </li>
      ))}
    </ul>
  );
};
