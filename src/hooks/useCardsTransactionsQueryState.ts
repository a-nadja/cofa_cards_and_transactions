import { parseAsString, useQueryStates } from "nuqs";

type CardsTransactionsQueryState = {
    selectedCardId: string | null;
    handleSelectCard: (cardId: string) => void;
};

export const useCardsTransactionsQueryState = (): CardsTransactionsQueryState => {
    const [{ card: selectedCardIdQuery }, setQuery] = useQueryStates({
        card: parseAsString,
    });

    const selectedCardId = selectedCardIdQuery && selectedCardIdQuery.trim() !== "" ? selectedCardIdQuery : null;

    const handleSelectCard = (cardId: string) => {
        if (cardId === selectedCardId) {
            return;
        }

        void setQuery({
            card: cardId,
        });
    };

    return {
        selectedCardId,
        handleSelectCard,
    };
};
