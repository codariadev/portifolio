"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ProductShot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export default function ProductShots({ shots }: { shots: ProductShot[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const hasPhone = shots.some((shot) => shot.height > shot.width);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) =>
        current === null ? current : (current + direction + shots.length) % shots.length,
      );
    },
    [shots.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  const current = openIndex === null ? null : shots[openIndex];

  return (
    <>
      <div className={`product-shots ${hasPhone ? "product-shots-mixed" : "product-shots-wide"}`}>
        {shots.map((shot, index) => {
          const isPhone = shot.height > shot.width;
          return (
            <figure
              key={shot.src}
              className={`product-shot ${isPhone ? "product-shot-phone" : "product-shot-wide"}`}
            >
              <button
                type="button"
                className="product-shot-frame"
                aria-label={`Ampliar imagem: ${shot.alt}`}
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setOpenIndex(index);
                }}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="product-shot-zoom" aria-hidden="true">
                  Ampliar
                </span>
              </button>
              <figcaption>{shot.caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="shot-lightbox"
        aria-label={current ? current.alt : "Imagem ampliada"}
        onClose={() => {
          setOpenIndex(null);
          lastTriggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {current ? (
          <figure className="shot-lightbox-figure">
            <img src={current.src} alt={current.alt} width={current.width} height={current.height} />
            <figcaption>{current.caption}</figcaption>
          </figure>
        ) : null}
        <div className="shot-lightbox-controls">
          <button type="button" onClick={() => step(-1)} aria-label="Imagem anterior">
            ← Anterior
          </button>
          <span aria-live="polite">
            {openIndex === null ? "" : `${openIndex + 1} de ${shots.length}`}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Próxima imagem">
            Próxima →
          </button>
          <button type="button" onClick={close} aria-label="Fechar imagem ampliada" autoFocus>
            Fechar ✕
          </button>
        </div>
      </dialog>
    </>
  );
}
