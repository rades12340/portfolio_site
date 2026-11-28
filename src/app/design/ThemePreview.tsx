"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import styles from "./design.module.css";

/** Wraps the style guide so it can be previewed in either theme. */
export function ThemePreview({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <div data-theme={theme} className={styles.preview}>
      <div className={styles.toolbar}>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-pressed={theme === "light"}
        >
          Theme: {theme} — switch to {theme === "dark" ? "light" : "dark"}
        </Button>
      </div>
      {children}
    </div>
  );
}
