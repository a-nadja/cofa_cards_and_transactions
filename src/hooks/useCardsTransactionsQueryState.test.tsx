import { NuqsAdapter } from "nuqs/adapters/react";
import { renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { useCardsTransactionsQueryState } from "./useCardsTransactionsQueryState";

const wrapper = ({ children }: PropsWithChildren) => <NuqsAdapter>{children}</NuqsAdapter>;

beforeEach(() => {
    window.history.replaceState(null, "", "/");
});

test("returns empty defaults when query params are missing", () => {
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    expect(result.current.selectedCardId).toBeNull();
});

test("restores selected card from query params", () => {
    window.history.replaceState(null, "", "/?card=card-2");

    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    expect(result.current.selectedCardId).toBe("card-2");
});