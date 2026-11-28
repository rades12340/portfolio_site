"use client";

import { useEffect, useState } from "react";
import { cx } from "../ui/cx";
import styles from "./NavBar.module.css";

export type NavLink = { href: string; label: string };

export function NavBar({ logo, links }: { logo: string; links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cx(styles.nav, scrolled && styles.scrolled)}>
      <div className={styles.logo}>{logo}</div>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
