import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import transactionsByCardId from "../../../data/transactions.json";
import { server } from "../../../setupTests";
import { createQueryClientWrapper } from "../../../test/testQueryClient";
import { useTransactions } from "./useTransactions";

const privateCardId = "lkmfkl-mlfkm-dlkfm";

test("should return transactions when request succeeds", async () => {
  const { result } = renderHook(() => useTransactions(privateCardId), {
    wrapper: createQueryClientWrapper(),
  });

  await waitFor(() => {
    expect(result.current.transactions).toEqual(transactionsByCardId[privateCardId]);
  });

  expect(result.current.error).toBeNull();
});

test("should not request transactions when active card id is empty", () => {
  const fetchSpy = vi.spyOn(globalThis, "fetch");
  const { result } = renderHook(() => useTransactions(""), {
    wrapper: createQueryClientWrapper(),
  });

  expect(result.current.transactions).toEqual([]);
  expect(result.current.error).toBeNull();
  expect(fetchSpy).not.toHaveBeenCalled();
  fetchSpy.mockRestore();
});

test("should return error and empty transactions when request fails", async () => {
  server.use(
    http.get(`/api/cards/${privateCardId}/transactions`, () => {
      return HttpResponse.json({ message: "Request failed" }, { status: 500 });
    }),
  );

  const { result } = renderHook(() => useTransactions(privateCardId), {
    wrapper: createQueryClientWrapper(),
  });

  await waitFor(() => {
    expect(result.current.error).toBeTruthy();
  });

  expect(result.current.transactions).toEqual([]);
});
