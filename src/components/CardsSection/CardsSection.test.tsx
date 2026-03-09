import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Card } from "../../types/types";
import { CardsSection } from "./CardsSection";

test("should render loading feedback while cards are loading", () => {
  render(<CardsSection cards={[]} isLoading={true} error={null} selectedCardId={null} onSelectCard={vi.fn()} />);

  const feedback = screen.getByRole("status");
  expect(feedback).toHaveTextContent("Loading cards...");
  expect(screen.queryByRole("group", { name: "Cards" })).not.toBeInTheDocument();
});

test("should render error feedback when cards request fails", () => {
  render(
    <CardsSection
      cards={[]}
      isLoading={false}
      error={new Error("Request failed")}
      selectedCardId={null}
      onSelectCard={vi.fn()}
    />,
  );

  const feedback = screen.getByRole("alert");
  expect(feedback).toBeInTheDocument();
  expect(feedback).toHaveTextContent("Unable to load data. Please try again.");
  expect(feedback).toHaveAttribute("aria-live", "assertive");
  expect(screen.queryByRole("group", { name: "Cards" })).not.toBeInTheDocument();
});

test("should render empty-state feedback when cards list is empty", () => {
  render(<CardsSection cards={[]} isLoading={false} error={null} selectedCardId={null} onSelectCard={vi.fn()} />);

  expect(screen.getByRole("status")).toHaveTextContent("No cards available.");
  expect(screen.queryByRole("group", { name: "Cards" })).not.toBeInTheDocument();
});

test("should render cards and wire selection behavior", async () => {
  const cards: Card[] = [
    { id: "card-1", description: "Private Card" },
    { id: "card-2", description: "Business Card" },
  ];
  const onSelectCard = vi.fn();

  render(<CardsSection cards={cards} isLoading={false} error={null} selectedCardId="card-2" onSelectCard={onSelectCard} />);

  const privateCard = screen.getByRole("radio", { name: /Private Card/i });
  const businessCard = screen.getByRole("radio", { name: /Business Card/i });
  expect(privateCard).not.toBeChecked();
  expect(businessCard).toBeChecked();

  await userEvent.click(privateCard);
  expect(onSelectCard).toHaveBeenCalledWith("card-1");
});
