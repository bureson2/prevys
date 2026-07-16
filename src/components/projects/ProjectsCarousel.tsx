"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Project } from "@/types/site";

import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectsCarousel.module.css";

type ProjectsCarouselProps = {
  projects: Project[];
};

export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canMoveBack, setCanMoveBack] = useState(false);
  const [canMoveForward, setCanMoveForward] = useState(projects.length > 1);

  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const tolerance = 2;
    setCanMoveBack(track.scrollLeft > tolerance);
    setCanMoveForward(
      track.scrollLeft + track.clientWidth < track.scrollWidth - tolerance,
    );
  }, []);

  useEffect(() => {
    updateControls();
    window.addEventListener("resize", updateControls);

    return () => window.removeEventListener("resize", updateControls);
  }, [updateControls]);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.82,
      behavior: "smooth",
    });
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.controls}>
        <p aria-live="polite">
          <span>{String(projects.length).padStart(2, "0")}</span> realizací
        </p>
        <div>
          <button
            type="button"
            aria-label="Předchozí realizace"
            disabled={!canMoveBack}
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Další realizace"
            disabled={!canMoveForward}
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className={styles.track}
        aria-label="Seznam vybraných realizací"
        onScroll={updateControls}
      >
        {projects.map((project, index) => (
          <li key={project.id}>
            <ProjectCard project={project} projectIndex={index} />
          </li>
        ))}
      </ul>
    </div>
  );
}
