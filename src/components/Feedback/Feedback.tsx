import styles from "./Feedback.module.css";

type FeedbackProps = {
  message: string;
  isError?: boolean;
};

export const Feedback = ({ message, isError = false }: FeedbackProps) => {
  const className = isError ? `${styles.feedback} ${styles.error}` : styles.feedback;
  const role = isError ? "alert" : "status";
  const ariaLive = isError ? "assertive" : "polite";

  return (
    <p className={className} role={role} aria-live={ariaLive}>
      {message}
    </p>
  );
};
