import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";
import styles from "./Card.module.css";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Lift the card on hover (use for clickable/featured cards). */
  interactive?: boolean;
};

/** Frosted-glass surface. Compose with Card.Media and Card.Body. */
export function Card({ interactive, className, ...rest }: CardProps) {
  return (
    <div
      className={cx(styles.card, interactive && styles.interactive, className)}
      {...rest}
    />
  );
}

/** Fixed-height media slot at the top of a card (wrap a next/image `fill`). */
function CardMedia({ children }: { children: ReactNode }) {
  return <div className={styles.media}>{children}</div>;
}

function CardBody({ children }: { children: ReactNode }) {
  return <div className={styles.body}>{children}</div>;
}

Card.Media = CardMedia;
Card.Body = CardBody;
