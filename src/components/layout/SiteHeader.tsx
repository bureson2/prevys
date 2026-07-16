import { navigation } from "@/data/navigation";

import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          className={styles.logo}
          href="#top"
          aria-label="Prevyš – úvodní stránka"
        >
          <span>PREVYŠ</span>
          <small>VÝŠIVKY</small>
        </a>

        <nav className={styles.desktopNavigation} aria-label="Hlavní navigace">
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

        <MobileMenu items={navigation} />
      </div>
    </header>
  );
}
