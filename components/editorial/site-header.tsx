"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { NavigationItem } from "@/content/profile";

type SiteHeaderProps = {
  navigation: NavigationItem[];
  name: string;
  linkedin: string;
};

export function SiteHeader({ navigation, name, linkedin }: SiteHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <Link href="/" className="site-mark" aria-label={`${name}, home`}>
          <span>MB</span>
          <span>Creative Developer</span>
        </Link>

        <div className="site-status" aria-label="Availability status">
          <span aria-hidden="true" /> Available for work
        </div>

        <button
          ref={triggerRef}
          className="menu-trigger"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          <span className="menu-trigger__glyph" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <div
        id="site-navigation"
        ref={dialogRef}
        className="menu-overlay"
        data-open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="menu-overlay__meta">
          <span>Navigation</span>
          <span>{name}</span>
        </div>

        <nav aria-label="Primary navigation">
          {navigation.map((item, index) => (
            <Link
              href={item.href}
              key={item.href}
              className={pathname === item.href ? "is-current" : ""}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>

        <div className="menu-overlay__footer">
          <span>Based in Pakistan</span>
          <Link href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </Link>
        </div>
      </div>
    </>
  );
}
