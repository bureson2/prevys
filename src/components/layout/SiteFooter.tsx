import { navigation } from "@/data/navigation";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.name}>PREVYŠ</p>
        <nav aria-label="Navigace v patičce">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Prevyš výšivky
        </p>
      </div>
    </footer>
  );
}
