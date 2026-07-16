import Image from "next/image";

import { services } from "@/data/services";

import styles from "./ServicesSection.module.css";

export function ServicesSection() {
  return (
    <section
      className={styles.section}
      id="sluzby"
      aria-labelledby="services-title"
    >
      <div className={styles.container}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Služby</p>
            <h2 id="services-title">Co pro vás můžeme vyšít</h2>
          </div>
          <p>
            Od jednoho osobního kusu po firemní série. Vybereme vhodný způsob
            zpracování podle motivu, materiálu a požadovaného výsledku.
          </p>
        </div>

        <ul className={styles.grid}>
          {services.map((service, index) => (
            <li className={styles.card} key={service.id}>
              <div className={styles.imageWrapper}>
                <Image
                  className={styles.image}
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className={styles.copy}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
