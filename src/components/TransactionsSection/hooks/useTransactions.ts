import { useQuery } from "@tanstack/react-query";
import { httpDataApi } from "../../../api/httpDataApi";

export const useTransactions = (activeCardId: string) => {
    const { data: transactions = [], isLoading, error } = useQuery({
        queryKey: ["transactions", activeCardId],
        queryFn: async () => {
            if (!activeCardId) {
                return [];
            }

            return httpDataApi.getTransactionsByCardId(activeCardId);
        },
        enabled: Boolean(activeCardId),
    });

    return { transactions, isLoading, error };
};
