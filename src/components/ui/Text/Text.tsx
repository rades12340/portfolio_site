import type { HTMLAttributes } from "react";
import { cx } from "../cx";
import styles from "./Text.module.css";

export type TextProps = HTMLAttributes<HTMLParagraphElement> & {
  /** `lead`: large intro copy. `body`: default. `muted`: secondary, smaller. */
  variant?: "lead" | "body" | "muted";
  /** Truncate after N lines (1–3) with an ellipsis. */
  clamp?: 1 | 2 | 3;
};

export function Text({
  variant = "body",
  clamp,
  className,
  style,
  ...rest
}: TextProps) {
  return (
    <p
      className={cx(styles[variant], clamp && styles.clamp, className)}
      style={clamp ? { WebkitLineClamp: clamp, ...style } : style}
      {...rest}
    />
  );
}
