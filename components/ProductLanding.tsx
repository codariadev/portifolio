import ProductShots, { type ProductShot } from "./ProductShots";
import ThemeToggle from "./ThemeToggle";
import LogoMark from "./LogoMark";
import SiteMenu from "./SiteMenu";

export type ProductLandingData = {
  eyebrow: string;
  title: string;
  lead: string;
  whatsappUrl: string;
  ctaLabel: string;
  screenshotsTitle: string;
  screenshotsNote?: string;
  screenshots: ProductShot[];
  benefitsTitle: string;
  benefits: { title: string; text: string }[];
  featuresTitle: string;
  features: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  plansTitle: string;
  plans: { name: string; price: string; period: string; items: string[] }[];
  plansNote?: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];
  finalTitle: string;
  finalText: string;
  jsonLd: object[];
};

export default function ProductLanding({ data }: { data: ProductLandingData }) {
  return (
    <>
      {data.jsonLd.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <header className="header">
        <div className="wrap header-in">
          <a href="/" className="brand">
            <LogoMark />
            <span className="brand-name">Codaria<span>Dev</span></span>
          </a>
          <SiteMenu
            desktopItems={[
              { label: "Soluções", href: "/#solucoes" },
              { label: "Projetos", href: "/#projetos" },
              { label: "Templates", href: "/#templates" },
              { label: "Contato", href: "/#contato" },
            ]}
            mobileItems={[
              { label: "Soluções", href: "/#solucoes" },
              { label: "Sobre", href: "/#sobre" },
              { label: "Formação", href: "/#formacao" },
              { label: "Habilidades", href: "/#habilidades" },
              { label: "Processo", href: "/#processo" },
              { label: "Projetos", href: "/#projetos" },
              { label: "Templates", href: "/#templates" },
              { label: "Desafios", href: "/#desafios" },
              { label: "Contato", href: "/#contato" },
            ]}
          >
            <ThemeToggle />
          </SiteMenu>
          <div className="header-actions">
            <ThemeToggle />
            <a className="btn btn-sm" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {data.ctaLabel}
            </a>
          </div>
        </div>
      </header>
      <main>
        <section className="product-hero-band">
          <div className="product-hero wrap">
          <a className="back-link" href="/#solucoes">
            ← Soluções por contratação
          </a>
          <p className="eyebrow">
            {data.eyebrow}
          </p>
          <h1>{data.title}</h1>
          <p className="lead">{data.lead}</p>
          <div className="cta">
            <a className="btn" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {data.ctaLabel}
            </a>
            <a className="btn btn-ghost" href="#planos">
              Ver planos e condições
            </a>
          </div>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="telas">
          <div className="section-head"><p className="section-index" aria-hidden="true">01</p><div><h2 id="telas">{data.screenshotsTitle}</h2></div></div>
          {data.screenshotsNote ? <p className="section-note">{data.screenshotsNote}</p> : null}
          <ProductShots shots={data.screenshots} />
        </section>

        <section className="section wrap" aria-labelledby="beneficios">
          <div className="section-head"><p className="section-index" aria-hidden="true">02</p><div><h2 id="beneficios">{data.benefitsTitle}</h2></div></div>
          <div className="product-grid">
            {data.benefits.map((item, index) => (
              <article key={item.title} className="product-card">
                <p className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="funcionalidades">
          <div className="section-head"><p className="section-index" aria-hidden="true">03</p><div><h2 id="funcionalidades">{data.featuresTitle}</h2></div></div>
          <div className="product-grid">
            {data.features.map((item, index) => (
              <article key={item.title} className="product-card">
                <p className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="como-funciona">
          <div className="section-head"><p className="section-index" aria-hidden="true">04</p><div><h2 id="como-funciona">{data.stepsTitle}</h2></div></div>
          <ol className="product-steps">
            {data.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                {step.text}
              </li>
            ))}
          </ol>
        </section>

        <section id="planos" className="section wrap" aria-labelledby="planos-titulo">
          <div className="section-head"><p className="section-index" aria-hidden="true">05</p><div><h2 id="planos-titulo">{data.plansTitle}</h2></div></div>
          <div className="product-grid">
            {data.plans.map((plan) => (
              <article key={plan.name} className="product-card">
                <h3>{plan.name}</h3>
                <p className="price">
                  {plan.price} <small>{plan.period}</small>
                </p>
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          {data.plansNote ? (
            <p className="section-note">
              {data.plansNote}
            </p>
          ) : null}
        </section>

        <section className="section wrap" aria-labelledby="perguntas">
          <div className="section-head"><p className="section-index" aria-hidden="true">06</p><div><h2 id="perguntas">{data.faqTitle}</h2></div></div>
          <div className="faq">
            {data.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-band">
          <div className="wrap product-cta">
            <h2>{data.finalTitle}</h2>
            <p>{data.finalText}</p>
            <a className="contact-email" href="mailto:codariadev@protonmail.com">codariadev@protonmail.com</a>
            <div className="cta">
              <a className="btn" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {data.ctaLabel}
              </a>
              <a className="btn btn-ghost" href="mailto:codariadev@protonmail.com">codariadev@protonmail.com</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-in">
          <p><LogoMark /> © {new Date().getFullYear()} Codaria Desenvolvimento Web. Todos os direitos reservados.</p>
          <p>
            <a href="/">Portfólio</a>
            <a href="/#solucoes">Soluções</a>
            <a href="mailto:codariadev@protonmail.com">codariadev@protonmail.com</a>
          </p>
        </div>
      </footer>
    </>
  );
}
