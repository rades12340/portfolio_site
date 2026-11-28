import type { HTMLAttributes } from "react";
import { cx } from "../cx";
import styles from "./Stat.module.css";

export type StatProps = {
  value: string;
  label: string;
  /** `sm` for cards, `lg` for case-study headers. */
  size?: "sm" | "lg";
};

/** A single headline metric: big value, small label underneath. */
export function Stat({ value, label, size = "sm" }: StatProps) {
  return (
    <div className={cx(styles.stat, styles[size])}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
    </div>
  );
}

/** Row of Stats, rendered as a description list. Cells share width equally. */
export function StatGroup({
  className,
  ...rest
}: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cx(styles.group, className)} {...rest} />;
}
