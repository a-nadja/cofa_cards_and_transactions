export interface Card {
  id: string;
  description: string;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
}

export type TransactionsByCardId = Record<string, Transaction[]>;
