import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { homeSections } from "@/data/home";

import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <p className={styles.eyebrow}>Prémiové vyšívání</p>
            <h1 id="hero-title" className={styles.heroTitle}>
              Výšivky pro značky, firmy i jednotlivce.
            </h1>
            <p className={styles.heroText}>
              Proměňujeme nápady v precizní výšivky, které vydrží a dělají
              radost.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryAction} href="#kontakt">
                Nezávazná poptávka
              </a>
              <a className={styles.textAction} href="#realizace">
                Prohlédnout realizace <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {homeSections.map((section) => (
          <section
            className={styles.section}
            id={section.id}
            key={section.id}
            aria-labelledby={`${section.id}-title`}
          >
            <div className={styles.container}>
              <p className={styles.eyebrow}>{section.eyebrow}</p>
              <div className={styles.sectionHeading}>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
                <p>{section.description}</p>
              </div>
            </div>
          </section>
        ))}
      </main>

      <SiteFooter />
    </>
  );
}
