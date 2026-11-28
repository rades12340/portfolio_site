import type { HTMLAttributes } from "react";
import { cx } from "../cx";
import { Heading } from "../Heading/Heading";
import styles from "./Section.module.css";

export type SectionProps = HTMLAttributes<HTMLElement> & {
  title?: string;
  /** Center the content (title underline stays left-aligned to the title). */
  centered?: boolean;
};

/** Page section: standard vertical rhythm, max-width container, optional title. */
export function Section({
  title,
  centered,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cx(styles.section, centered && styles.centered, className)}
      {...rest}
    >
      {title && <Heading as="h2">{title}</Heading>}
      {children}
    </section>
  );
}
