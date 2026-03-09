import styles from "./AmountFilter.module.css";

type AmountFilterProps = {
  value: string;
  onChange: (value: string) => void;
};

export const AmountFilter = ({ value, onChange }: AmountFilterProps) => {
  return (
    <section className={styles.filterSection} aria-labelledby="amount-filter-label">
      <label id="amount-filter-label" htmlFor="amount-filter-input" className={styles.filterLabel}>
        Amount Filter
      </label>
      <input
        id="amount-filter-input"
        className={styles.filterInput}
        type="number"
        inputMode="decimal"
        placeholder="Amount"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </section>
  );
};
