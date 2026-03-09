import type { CSSProperties } from "react";

export type CardAccentStyle = CSSProperties & {
  "--card-accent-bg": string;
};

const cardAccentColors = ["#dbeafe", "#dcfce7", "#fef3c7", "#fae8ff"];

export const getCardAccent = (cardId: string): string => {
  let charCodeSum = 0;

  for (const char of cardId) {
    charCodeSum += char.charCodeAt(0);
  }

  return cardAccentColors[charCodeSum % cardAccentColors.length];
};

export const getAccentStyle = (accentColor: string): CardAccentStyle => ({
  "--card-accent-bg": accentColor,
});

export const getCardAccentStyle = (cardId: string): CardAccentStyle => {
  return getAccentStyle(getCardAccent(cardId));
};
