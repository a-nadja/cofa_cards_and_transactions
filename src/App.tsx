import { CardsSection } from "./components/CardsSection/CardsSection";
import { useCards } from "./components/CardsSection/hooks/useCards";
import { useCardsTransactionsQueryState } from "./hooks/useCardsTransactionsQueryState";
import { AmountFilter } from "./components/AmountFilter/AmountFilter";
import { TransactionsSection } from "./components/TransactionsSection/TransactionsSection";
import styles from "./App.module.css";

const App = () => {
  const { cards, isLoading, error } = useCards();
  const {
    selectedCardId,
    amountFilter,
    handleSelectCard: handleSelectCardQueryState,
    handleAmountFilterChange,
  } = useCardsTransactionsQueryState();
  const handleSelectCard = (cardId: string) => {
    const isSwitchingBetweenSelectedCards = selectedCardId !== null && cardId !== selectedCardId;
    handleSelectCardQueryState(cardId, { resetAmount: isSwitchingBetweenSelectedCards });
  };

  return (
    <main className={styles.app}>
      <h1 className={styles.screenTitle}>Cards & Transactions</h1>

      <CardsSection
        cards={cards}
        isLoading={isLoading}
        error={error}
        selectedCardId={selectedCardId}
        onSelectCard={handleSelectCard}
      />

      <AmountFilter value={amountFilter} onChange={handleAmountFilterChange} />

      {!selectedCardId ? (
        <p>Select a card to see transactions.</p>
      ) : (
        <TransactionsSection activeCardId={selectedCardId} amountFilter={amountFilter} />
      )}
    </main>
  );
};

export default App;
