"use client";

import { useEffect, useState, type ReactNode } from "react";

type Item = { label: string; href: string };

export default function SiteMenu({
  desktopItems,
  mobileItems,
  children,
}: {
  desktopItems: Item[];
  mobileItems: Item[];
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav className="desktop-nav" aria-label="Principal">
        <ul>
          {desktopItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      {open ? (
        <div className="mobile-menu" id="menu-mobile">
          <nav aria-label="Menu">
            <ul>
              {mobileItems.map((item, index) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {children ? <div className="mobile-menu-actions">{children}</div> : null}
        </div>
      ) : null}
    </>
  );
}
