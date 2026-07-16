"use client";

import { useEffect, useRef, useState } from "react";

import type { NavigationItem } from "@/types/site";

import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  items: NavigationItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function closeMenu(restoreFocus = false) {
    setIsOpen(false);

    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu(true);
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={styles.mobileMenu}>
      <button
        ref={triggerRef}
        className={styles.trigger}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen(true)}
      >
        Menu
        <span className={styles.menuIcon} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      {isOpen && (
        <div className={styles.panel} id="mobile-navigation">
          <div className={styles.panelHeader}>
            <span className={styles.panelBrand} aria-hidden="true">
              PREVYŠ
            </span>
            <button
              ref={closeRef}
              className={styles.close}
              type="button"
              aria-label="Zavřít menu"
              onClick={() => closeMenu(true)}
            >
              Zavřít <span aria-hidden="true">×</span>
            </button>
          </div>

          <nav aria-label="Mobilní navigace">
            <ul className={styles.links}>
              {items.map((item, index) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => closeMenu()}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            className={styles.panelCta}
            href="#kontakt"
            onClick={() => closeMenu()}
          >
            Nezávazná poptávka <span aria-hidden="true">→</span>
          </a>
        </div>
      )}
    </div>
  );
}
