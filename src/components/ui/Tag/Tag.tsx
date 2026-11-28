import type { HTMLAttributes } from "react";
import { cx } from "../cx";
import styles from "./Tag.module.css";

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  /** `accent`: pill for skills. `neutral`: compact label for tech stacks. */
  variant?: "accent" | "neutral";
};

export function Tag({ variant = "accent", className, ...rest }: TagProps) {
  return (
    <span className={cx(styles.tag, styles[variant], className)} {...rest} />
  );
}

/** Wrapping row of tags with consistent gaps. */
export function TagList({
  gap = "md",
  className,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { gap?: "sm" | "md" }) {
  return (
    <div
      className={cx(styles.list, styles[`gap-${gap}`], className)}
      {...rest}
    />
  );
}
