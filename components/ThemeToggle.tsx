"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-pressed={theme === "light"}
      aria-label={theme === "dark" ? "Tema claro" : "Tema preto"}
      title={theme === "dark" ? "Tema claro" : "Tema preto"}
    >
      <span aria-hidden="true">{theme === "dark" ? "○" : "●"}</span>
      {theme === "dark" ? "Claro" : "Preto"}
    </button>
  );
}
