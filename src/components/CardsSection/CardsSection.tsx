import type { Card } from "../../types/types";
import { Feedback } from "../Feedback/Feedback";
import { CardSelector } from "./components/CardSelector/CardSelector";

type CardsSectionProps = {
  cards: Card[];
  isLoading: boolean;
  error: unknown;
  selectedCardId: string | null;
  onSelectCard: (cardId: string) => void;
};

type FeedbackState = {
  message: string;
  isError?: boolean;
} | null;

export const CardsSection = ({ cards, isLoading, error, selectedCardId, onSelectCard }: CardsSectionProps) => {
  let feedback: FeedbackState = null;

  if (isLoading) {
    feedback = { message: "Loading cards..." };
  } else if (error) {
    feedback = { message: "Unable to load data. Please try again.", isError: true };
  } else if (cards.length === 0) {
    feedback = { message: "No cards available." };
  }

  if (feedback) {
    return <Feedback message={feedback.message} isError={feedback.isError} />;
  }

  return <CardSelector cards={cards} selectedCardId={selectedCardId} onSelectCard={onSelectCard} />;
};
