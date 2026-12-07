import { useEffect, useRef, useState } from "react";
import type { Template } from "@/data/content";

export default function Templates({ templates }: { templates: Template[] }) {
  const [open, setOpen] = useState<Template | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Fecha com Esc e trava a rolagem da página enquanto o modal está aberto.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open ]);

  return (
    <>
      <ul className="templates">
        {templates.map((t) => (
          <li key={t.title} className="template-card">
            <button
              type="button"
              className="template-preview"
              onClick={() => setOpen(t)}
              aria-label={`Ver prévia completa de ${t.title}`}
            >
              <span className="template-images">
                <img src={t.images.desktop} alt={`${t.title} — desktop`} loading="lazy" />
                <img src={t.images.mobile} alt={`${t.title} — mobile`} loading="lazy" />
              </span>
            </button>
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <ul className="tags">
              {t.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {open && (
        <div
          className="modal-overlay"
          onClick={() => setOpen(null)}
        >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`Prévia completa de ${open.title}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h3>{open.title}</h3>
              <button
                type="button"
                ref={closeButtonRef}
                className="modal-close"
                onClick={() => setOpen(null)}
                aria-label="Fechar prévia"
              >
                ✕
              </button>
            </div>
            <p className="modal-desc">{open.description}</p>
            <div className="modal-images">
              <figure>
                <figcaption>Desktop</figcaption>
                <img src={open.images.desktop} alt={`${open.title} — página completa no desktop`} />
              </figure>
              <figure>
                <figcaption>Mobile</figcaption>
                <img src={open.images.mobile} alt={`${open.title} — página completa no mobile`} />
              </figure>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
