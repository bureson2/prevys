import Image from "next/image";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ServicesSection } from "@/components/services/ServicesSection";

import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-title">
          <Image
            className={styles.heroImage}
            src="/images/hero-embroidery.png"
            alt="Detail vyšívacího stroje při práci s černou nití"
            fill
            preload
            sizes="100vw"
          />
          <div className={styles.heroOverlay} aria-hidden="true" />

          <div className={`${styles.container} ${styles.heroContent}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Prémiové vyšívání</p>
              <h1 id="hero-title" className={styles.heroTitle}>
                Výšivky pro značky, firmy i jednotlivce.
              </h1>
              <p className={styles.heroText}>
                Od jednoho originálu po firemní série. Proměňujeme vaše nápady
                v precizní výšivky, které vydrží.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryAction} href="#kontakt">
                  Nezávazná poptávka <span aria-hidden="true">→</span>
                </a>
                <a className={styles.textAction} href="#realizace">
                  Prohlédnout realizace <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <ProjectsSection />
        <ServicesSection />

        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </>
  );
}
