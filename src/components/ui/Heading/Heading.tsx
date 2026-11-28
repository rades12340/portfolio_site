import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../cx";
import styles from "./Heading.module.css";

export type HeadingSize = "display" | "section" | "card";

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Semantic level — choose by document outline, not looks. */
  as?: "h1" | "h2" | "h3" | "h4";
  /** Visual size — independent of `as`. */
  size?: HeadingSize;
};

const defaultSize: Record<NonNullable<HeadingProps["as"]>, HeadingSize> = {
  h1: "display",
  h2: "section",
  h3: "card",
  h4: "card",
};

export function Heading({ as = "h2", size, className, ...rest }: HeadingProps) {
  const Tag = as;
  return (
    <Tag
      className={cx(styles.heading, styles[size ?? defaultSize[as]], className)}
      {...rest}
    />
  );
}

/** Accent-colored, glowing span for emphasis inside a heading. */
export function Highlight({ children }: { children: ReactNode }) {
  return <span className={styles.highlight}>{children}</span>;
}
