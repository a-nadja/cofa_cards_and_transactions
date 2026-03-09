import { NuqsAdapter } from "nuqs/adapters/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { useCardsTransactionsQueryState } from "./useCardsTransactionsQueryState";

const wrapper = ({ children }: PropsWithChildren) => <NuqsAdapter>{children}</NuqsAdapter>;

beforeEach(() => {
    window.history.replaceState(null, "", "/");
});

test("returns empty defaults when query params are missing", () => {
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    expect(result.current.selectedCardId).toBeNull();
    expect(result.current.amountFilter).toBe("");
});

test("restores selected card and amount filter from query params", () => {
    window.history.replaceState(null, "", "/?card=card-2&amount=500");

    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    expect(result.current.selectedCardId).toBe("card-2");
    expect(result.current.amountFilter).toBe("500");
});

test("updates and clears amount filter in query params", async () => {
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    act(() => {
        result.current.handleAmountFilterChange("500");
    });

    await waitFor(() => {
        expect(window.location.search).toContain("amount=500");
        expect(result.current.amountFilter).toBe("500");
    });

    act(() => {
        result.current.handleAmountFilterChange("");
    });

    await waitFor(() => {
        expect(window.location.search).not.toContain("amount=");
        expect(result.current.amountFilter).toBe("");
    });
});

test("keeps prefilled amount when selecting first card", async () => {
    window.history.replaceState(null, "", "/?amount=500");
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    act(() => {
        result.current.handleSelectCard("card-2");
    });

    await waitFor(() => {
        expect(window.location.search).toContain("card=card-2");
        expect(window.location.search).toContain("amount=500");
    });
    expect(result.current.selectedCardId).toBe("card-2");
    expect(result.current.amountFilter).toBe("500");
});

test("resets amount filter when switching between selected cards", async () => {
    window.history.replaceState(null, "", "/?card=card-2&amount=500");
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    act(() => {
        result.current.handleSelectCard("card-1");
    });

    await waitFor(() => {
        expect(window.location.search).toContain("card=card-1");
        expect(window.location.search).not.toContain("amount=");
        expect(result.current.selectedCardId).toBe("card-1");
        expect(result.current.amountFilter).toBe("");
    });
});

test("ignores selecting the same card", async () => {
    window.history.replaceState(null, "", "/?card=card-2&amount=500");
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });
    const initialSearch = window.location.search;

    act(() => {
        result.current.handleSelectCard("card-2");
    });

    await waitFor(() => {
        expect(window.location.search).toBe(initialSearch);
        expect(result.current.selectedCardId).toBe("card-2");
        expect(result.current.amountFilter).toBe("500");
    });
});

test("allows overriding amount reset on card selection", async () => {
    window.history.replaceState(null, "", "/?card=card-unknown&amount=500");
    const { result } = renderHook(() => useCardsTransactionsQueryState(), { wrapper });

    act(() => {
        result.current.handleSelectCard("card-1", { resetAmount: false });
    });

    await waitFor(() => {
        expect(window.location.search).toContain("card=card-1");
        expect(window.location.search).toContain("amount=500");
    });
});