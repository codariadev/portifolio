import ProductShots, { type ProductShot } from "./ProductShots";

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
            Codaria<span>Dev</span>
          </a>
          <a className="btn btn-sm" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
            {data.ctaLabel}
          </a>
        </div>
      </header>
      <main>
        <section className="product-hero wrap">
          <a className="back-link" href="/#solucoes">
            ← Soluções por contratação
          </a>
          <p className="eyebrow" style={{ marginTop: "1.5rem" }}>
            {data.eyebrow}
          </p>
          <h1>{data.title}</h1>
          <p className="lead">{data.lead}</p>
          <div className="cta" style={{ marginTop: "1.75rem" }}>
            <a className="btn" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {data.ctaLabel}
            </a>
            <a className="btn btn-ghost" href="#planos">
              Ver planos e condições
            </a>
          </div>
        </section>

        <section className="section wrap" aria-labelledby="telas">
          <h2 id="telas">{data.screenshotsTitle}</h2>
          {data.screenshotsNote ? <p className="section-note">{data.screenshotsNote}</p> : null}
          <ProductShots shots={data.screenshots} />
        </section>

        <section className="section wrap" aria-labelledby="beneficios">
          <h2 id="beneficios">{data.benefitsTitle}</h2>
          <div className="product-grid">
            {data.benefits.map((item) => (
              <article key={item.title} className="product-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="funcionalidades">
          <h2 id="funcionalidades">{data.featuresTitle}</h2>
          <div className="product-grid">
            {data.features.map((item) => (
              <article key={item.title} className="product-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="como-funciona">
          <h2 id="como-funciona">{data.stepsTitle}</h2>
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
          <h2 id="planos-titulo">{data.plansTitle}</h2>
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
            <p className="section-note" style={{ marginTop: "1rem" }}>
              {data.plansNote}
            </p>
          ) : null}
        </section>

        <section className="section wrap" aria-labelledby="perguntas">
          <h2 id="perguntas">{data.faqTitle}</h2>
          <div className="faq">
            {data.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap">
          <div className="product-cta">
            <h2>{data.finalTitle}</h2>
            <p>{data.finalText}</p>
            <a className="btn" href={data.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {data.ctaLabel}
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-in">
          <p>© {new Date().getFullYear()} Codaria Desenvolvimento Web. Todos os direitos reservados.</p>
          <p>
            <a href="/">Portfólio</a>
            <a href="/#solucoes">Soluções</a>
          </p>
        </div>
      </footer>
    </>
  );
}
