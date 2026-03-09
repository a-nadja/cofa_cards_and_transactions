import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import cards from "../../../data/cards.json";
import { server } from "../../../setupTests";
import { createQueryClientWrapper } from "../../../test/testQueryClient";
import { useCards } from "./useCards";

test("should return cards when request succeeds", async () => {
  const { result } = renderHook(() => useCards(), { wrapper: createQueryClientWrapper() });

  await waitFor(() => {
    expect(result.current.cards).toEqual(cards);
  });

  expect(result.current.error).toBeNull();
});

test("should return error and empty cards when request fails", async () => {
  server.use(
    http.get("/api/cards", () => {
      return HttpResponse.json({ message: "Request failed" }, { status: 500 });
    }),
  );

  const { result } = renderHook(() => useCards(), { wrapper: createQueryClientWrapper() });

  await waitFor(() => {
    expect(result.current.error).toBeTruthy();
  });

  expect(result.current.cards).toEqual([]);
});
