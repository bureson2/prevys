"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

import type { Project } from "@/types/site";

import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  projectIndex: number;
};

export function ProjectCard({ project, projectIndex }: ProjectCardProps) {
  const [activeImage, setActiveImage] = useState(0);
  const swipeStartX = useRef<number | null>(null);
  const hasMultipleImages = project.images.length > 1;

  function showImage(index: number) {
    const lastIndex = project.images.length - 1;
    setActiveImage(Math.min(Math.max(index, 0), lastIndex));
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!hasMultipleImages) return;
    swipeStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (swipeStartX.current === null) return;

    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(distance) < 45) return;
    showImage(activeImage + (distance < 0 ? 1 : -1));
  }

  const image = project.images[activeImage];

  return (
    <article className={styles.card}>
      <div
        className={styles.media}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartX.current = null;
        }}
      >
        <Image
          className={styles.image}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 82vw, 24vw"
        />

        <span className={styles.projectNumber} aria-hidden="true">
          {String(projectIndex + 1).padStart(2, "0")}
        </span>

        {hasMultipleImages && (
          <>
            <button
              className={`${styles.imageControl} ${styles.previousImage}`}
              type="button"
              aria-label={`Předchozí obrázek realizace ${project.title}`}
              disabled={activeImage === 0}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => showImage(activeImage - 1)}
            >
              ←
            </button>
            <button
              className={`${styles.imageControl} ${styles.nextImage}`}
              type="button"
              aria-label={`Další obrázek realizace ${project.title}`}
              disabled={activeImage === project.images.length - 1}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => showImage(activeImage + 1)}
            >
              →
            </button>
          </>
        )}

        <div className={styles.imageCount} aria-live="polite">
          {String(activeImage + 1).padStart(2, "0")} /{" "}
          {String(project.images.length).padStart(2, "0")}
        </div>
      </div>

      <div className={styles.caption}>
        <h3>{project.title}</h3>
        <p>{project.category}</p>
      </div>
    </article>
  );
}
