import { navigation } from "@/data/navigation";

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#top" aria-label="Prevyš – úvodní stránka">
        <span>PREVYŠ</span>
        <small>VÝŠIVKY</small>
      </a>

      <nav aria-label="Hlavní navigace">
        <ul className={styles.navigation}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <a className={styles.cta} href="#kontakt">
        Poptávka <span aria-hidden="true">→</span>
      </a>
    </header>
  );
}
