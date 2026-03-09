import { parseAsString, useQueryStates } from "nuqs";

type CardsTransactionsQueryState = {
    selectedCardId: string | null;
    amountFilter: string;
    handleSelectCard: (cardId: string, options?: { resetAmount?: boolean }) => void;
    handleAmountFilterChange: (value: string) => void;
};

export const useCardsTransactionsQueryState = (): CardsTransactionsQueryState => {
    const [{ card: selectedCardIdQuery, amount: amountFilterQuery }, setQuery] = useQueryStates({
        card: parseAsString,
        amount: parseAsString,
    });

    const selectedCardId = selectedCardIdQuery && selectedCardIdQuery.trim() !== "" ? selectedCardIdQuery : null;
    const normalizedAmountFilterQuery = amountFilterQuery && amountFilterQuery.trim() !== "" ? amountFilterQuery : null;
    const amountFilter = normalizedAmountFilterQuery ?? "";

    const handleSelectCard = (cardId: string, options?: { resetAmount?: boolean }) => {
        if (cardId === selectedCardId) {
            return;
        }

        const shouldResetAmount = options?.resetAmount ?? selectedCardId !== null;
        void setQuery({
            card: cardId,
            amount: shouldResetAmount ? null : normalizedAmountFilterQuery,
        });
    };

    const handleAmountFilterChange = (value: string) => {
        void setQuery({ amount: value.trim() === "" ? null : value });
    };

    return {
        selectedCardId,
        amountFilter,
        handleSelectCard,
        handleAmountFilterChange,
    };
};
