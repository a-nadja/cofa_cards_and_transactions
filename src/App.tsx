import { CardsSection } from "./components/CardsSection/CardsSection";
import { useCards } from "./components/CardsSection/hooks/useCards";
import { useCardsTransactionsQueryState } from "./hooks/useCardsTransactionsQueryState";
import styles from "./App.module.css";

const App = () => {
  const { cards, isLoading, error } = useCards();
  const {
    selectedCardId,
    handleSelectCard: handleSelectCardQueryState,
  } = useCardsTransactionsQueryState();
  const handleSelectCard = (cardId: string) => {
    handleSelectCardQueryState(cardId);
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
    </main>
  );
};

export default App;
