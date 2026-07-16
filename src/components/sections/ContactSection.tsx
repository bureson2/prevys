import { contactDetails } from "@/data/contact";

import styles from "./ContactSection.module.css";

export function ContactSection() {
  return (
    <section
      className={styles.contact}
      id="kontakt"
      aria-labelledby="kontakt-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Kontakt</p>
          <h2 id="kontakt-title">Máte nápad? Pojďme ho společně vyšít.</h2>
          <p className={styles.intro}>
            Napište nám základní představu, počet kusů a termín. Ozveme se a
            navrhneme další postup.
          </p>
        </div>

        <a className={styles.email} href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
          <span aria-hidden="true">↗</span>
        </a>

        <div className={styles.content}>
          <address className={styles.details}>
            <div>
              <p className={styles.label}>Telefon</p>
              <a href={`tel:${contactDetails.phoneHref}`}>
                {contactDetails.phone}
              </a>
            </div>
            <div>
              <p className={styles.label}>Ateliér</p>
              <p>
                {contactDetails.addressLines[0]}
                <br />
                {contactDetails.addressLines[1]}
              </p>
            </div>
            <div>
              <p className={styles.label}>Kdy jsme tu</p>
              <p>{contactDetails.openingHours}</p>
            </div>
            <div>
              <p className={styles.label}>Instagram</p>
              <a
                href={contactDetails.instagramHref}
                target="_blank"
                rel="noreferrer"
              >
                {contactDetails.instagramLabel}
              </a>
            </div>
          </address>

          <div
            className={styles.map}
            role="img"
            aria-label="Orientační mapa umístění ateliéru – dočasný vizuální náhled"
          >
            <span className={`${styles.road} ${styles.roadOne}`} />
            <span className={`${styles.road} ${styles.roadTwo}`} />
            <span className={`${styles.road} ${styles.roadThree}`} />
            <span className={`${styles.block} ${styles.blockOne}`} />
            <span className={`${styles.block} ${styles.blockTwo}`} />
            <span className={styles.pin}>
              <span>PREVYŠ</span>
            </span>
            <span className={styles.mapNote}>Orientační náhled mapy</span>
          </div>
        </div>

        <p className={styles.placeholderNote}>
          Kontaktní údaje a poloha jsou v této fázi pouze ukázkové.
        </p>
      </div>
    </section>
  );
}
