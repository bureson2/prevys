import { projects } from "@/data/projects";

import { ProjectsCarousel } from "./ProjectsCarousel";
import styles from "./ProjectsSection.module.css";

export function ProjectsSection() {
  return (
    <section
      className={styles.section}
      id="realizace"
      aria-labelledby="realizace-title"
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Naše práce</p>
          <h2 id="realizace-title">Vybrané realizace</h2>
        </div>
        <p className={styles.hint}>
          Šipkami procházejte realizace. Snímky uvnitř karty lze přepnout
          tlačítky nebo tažením.
        </p>
      </div>

      <ProjectsCarousel projects={projects} />
    </section>
  );
}
