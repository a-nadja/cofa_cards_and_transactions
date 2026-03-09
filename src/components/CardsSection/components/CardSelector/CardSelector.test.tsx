import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Card } from "../../../../types/types";
import { CardSelector } from "./CardSelector";

const cards: Card[] = [
  { id: "card-1", description: "Private Card" },
  { id: "card-2", description: "Business Card" },
];

const getPrivateCard = () => screen.getByRole("radio", { name: /Private Card/i });
const getBusinessCard = () => screen.getByRole("radio", { name: /Business Card/i });

test("should render no radio options when cards list is empty", () => {
  render(<CardSelector cards={[]} selectedCardId={null} onSelectCard={vi.fn()} />);

  const group = screen.getByRole("group", { name: "Cards" });
  const radios = screen.queryAllByRole("radio");

  expect(group).toBeInTheDocument();
  expect(radios).toHaveLength(0);
});

test("should render all cards as radio options", () => {
  render(<CardSelector cards={cards} selectedCardId={null} onSelectCard={vi.fn()} />);

  expect(getPrivateCard()).toBeInTheDocument();
  expect(getBusinessCard()).toBeInTheDocument();
});

test("should call onSelectCard with card id when radio is clicked", async () => {
  const onSelectCard = vi.fn();
  const user = userEvent.setup();

  render(<CardSelector cards={cards} selectedCardId={null} onSelectCard={onSelectCard} />);

  await user.click(getPrivateCard());

  expect(onSelectCard).toHaveBeenCalledTimes(1);
  expect(onSelectCard).toHaveBeenCalledWith("card-1");
});

test("should call onSelectCard with card id when selected by keyboard", async () => {
  const onSelectCard = vi.fn();
  const user = userEvent.setup();

  render(<CardSelector cards={cards} selectedCardId={null} onSelectCard={onSelectCard} />);

  const businessCard = getBusinessCard();
  businessCard.focus();
  await user.keyboard("[Space]");

  expect(onSelectCard).toHaveBeenCalledTimes(1);
  expect(onSelectCard).toHaveBeenCalledWith("card-2");
});

test("should update checked state when selectedCardId changes", () => {
  const { rerender } = render(<CardSelector cards={cards} selectedCardId={null} onSelectCard={vi.fn()} />);

  expect(getPrivateCard()).not.toBeChecked();
  expect(getBusinessCard()).not.toBeChecked();

  rerender(<CardSelector cards={cards} selectedCardId="card-1" onSelectCard={vi.fn()} />);

  expect(getPrivateCard()).toBeChecked();
  expect(getBusinessCard()).not.toBeChecked();

  rerender(<CardSelector cards={cards} selectedCardId="card-2" onSelectCard={vi.fn()} />);

  expect(getPrivateCard()).not.toBeChecked();
  expect(getBusinessCard()).toBeChecked();
});
