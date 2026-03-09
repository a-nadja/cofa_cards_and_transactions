import { useQuery } from "@tanstack/react-query";
import { httpDataApi } from "../../../api/httpDataApi";

export const useCards = () => {
    const { data: cards = [], isLoading, error } = useQuery({
        queryKey: ["cards"],
        queryFn: () => httpDataApi.getCards(),
    });

    return { cards, isLoading, error };
};
