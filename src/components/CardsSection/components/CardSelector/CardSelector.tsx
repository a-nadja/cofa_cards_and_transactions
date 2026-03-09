import type { Card } from "../../../../types/types";
import { getCardAccentStyle } from "../../../../utils/getCardAccent";
import styles from "./CardSelector.module.css";

type CardSelectorProps = {
  cards: Card[];
  selectedCardId: string | null;
  onSelectCard: (cardId: string) => void;
};

export const CardSelector = ({ cards, selectedCardId, onSelectCard }: CardSelectorProps) => {
  return (
    <fieldset className={styles.cardsGrid} aria-label="Cards">
      {cards.map((card) => {
        const isSelected = card.id === selectedCardId;
        const inputId = `card-${card.id}`;
        const tileClassName = isSelected
          ? `${styles.cardTile} ${styles.cardTileSelected}`
          : styles.cardTile;

        return (
          <div key={card.id}>
            <input
              id={inputId}
              className={styles.cardRadio}
              type="radio"
              name="selected-card"
              checked={isSelected}
              onChange={() => onSelectCard(card.id)}
            />
            <label className={tileClassName} htmlFor={inputId} style={getCardAccentStyle(card.id)}>
              <span className={styles.cardTitle}>{card.description}</span>
              <span className={styles.cardSubtitle}>{card.id}</span>
            </label>
          </div>
        );
      })}
    </fieldset>
  );
};
