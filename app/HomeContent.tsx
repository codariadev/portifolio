"use client";

import Avatar from "@/components/Avatar";
import Projects from "@/components/Projects";
import Templates from "@/components/Templates";
import Study from "@/components/Study";
import ThemeToggle from "@/components/ThemeToggle";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import LogoMark from "@/components/LogoMark";
import SiteMenu from "@/components/SiteMenu";

function SectionHead({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <div className="section-head">
      <p className="section-index" aria-hidden="true">{index}</p>
      <div>
        <h2>{title}</h2>
        {note ? <p className="section-note">{note}</p> : null}
      </div>
    </div>
  );
}

export default function HomeContent() {
  const { t, lang } = useLanguage();
  const { profile, about, education, courses, projects, templates, challenges, skillGroups, solutions, ui } = t;
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(ui.whatsappMessage)}`;
  const menuProject = projects.find((project) => project.repo?.includes("cardapio-digital"));
  const menuParts = menuProject ? menuProject.title.split(" — ") : [];
  const productCards = [
    ...solutions.slice(0, 1).map((sol) => ({
      title: sol.title, tagline: sol.tagline, description: sol.description, stack: sol.stack,
      href: sol.href, linkLabel: ui.seeSolution, external: false,
    })),
    ...(menuProject ? [{
      title: menuParts[0] ?? menuProject.title, tagline: menuParts[1] ?? "",
      description: menuProject.description, stack: menuProject.stack,
      href: menuProject.repo ?? "#projetos", linkLabel: ui.seeCode, external: true,
    }] : []),
    ...solutions.slice(1).map((sol) => ({
      title: sol.title, tagline: sol.tagline, description: sol.description, stack: sol.stack,
      href: sol.href, linkLabel: ui.seeSolution, external: false,
    })),
  ];
  const copy = lang === "pt" ? {
    heroTitle: <>Sistemas que <em>vendem</em> por você</>,
    quote: "Pedir orçamento",
    processTitle: "Como funciona a contratação",
    steps: [
      { title: "Conversa", text: `${ui.contactText} ${ui.whatsappCta} ou pelo e-mail ${profile.email}.` },
      { title: "Configuração completa", text: "Produtos prontos, contratados direto comigo: eu configuro e deixo tudo pronto para usar." },
      { title: "Acompanhamento e suporte", text: "Eu acompanho e dou suporte direto, sem fila de atendimento genérico." },
    ],
  } : {
    heroTitle: <>Systems that <em>sell</em> for you</>,
    quote: "Request a quote",
    processTitle: "How hiring works",
    steps: [
      { title: "Conversation", text: `${ui.contactText} ${ui.whatsappCta} or email ${profile.email}.` },
      { title: "Full setup", text: "Ready-made products hired directly from me: I set everything up, ready to use." },
      { title: "Follow-up and support", text: "I follow along and provide direct support, with no generic support queue." },
    ],
  };

  return (
    <>
      <a className="skip" href="#conteudo">{ui.skip}</a>
      <header className="header">
        <div className="wrap header-in">
          <a href="#topo" className="brand">
            <LogoMark />
            <span className="brand-name">Codaria<span>Dev</span></span>
          </a>
          <SiteMenu
            desktopItems={[
              { label: lang === "pt" ? "Soluções" : "Solutions", href: "#solucoes" },
              { label: ui.projectsTitle, href: "#projetos" },
              { label: "Templates", href: "#templates" },
              { label: lang === "pt" ? "Contato" : "Contact", href: "#contato" },
            ]}
            mobileItems={[
              { label: lang === "pt" ? "Soluções" : "Solutions", href: "#solucoes" },
              { label: lang === "pt" ? "Sobre" : "About", href: "#sobre" },
              { label: ui.educationTitle, href: "#formacao" },
              { label: ui.skillsTitle, href: "#habilidades" },
              { label: lang === "pt" ? "Processo" : "Process", href: "#processo" },
              { label: ui.projectsTitle, href: "#projetos" },
              { label: "Templates", href: "#templates" },
              { label: ui.challengesTitle, href: "#desafios" },
              { label: lang === "pt" ? "Contato" : "Contact", href: "#contato" },
            ]}
          >
            <ThemeToggle />
            <LanguageToggle />
          </SiteMenu>
          <div className="header-actions">
            <ThemeToggle />
            <LanguageToggle />
            <a className="btn btn-sm" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{ui.talkToMe}</a>
          </div>
        </div>
      </header>
      <main id="conteudo">
        <section id="topo" className="hero-band">
          <div className="wrap hero">
            <div className="hero-text">
              <p className="eyebrow"><LogoMark />CodariaDev — {profile.location}</p>
              <h1>{copy.heroTitle}</h1>
              <p className="hero-headline">{profile.headline}</p>
              <p className="lead">{profile.welcome} {profile.name}, {profile.role.toLowerCase()}. {profile.intro}</p>
              <div className="cta">
                <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{copy.quote}</a>
                <a className="btn btn-ghost" href="#projetos">{ui.seeProjects}</a>
              </div>
              <p className="status"><i aria-hidden="true" />{ui.available}</p>
              <ul className="hero-socials">
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href={profile.x} target="_blank" rel="noopener noreferrer">X</a></li>
                <li><a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              </ul>
            </div>
            <figure className="hero-photo">
              <Avatar src={profile.photo} name={profile.name} />
              <figcaption><strong>{profile.name}</strong><span>{profile.role} — {profile.location}</span></figcaption>
            </figure>
          </div>
          <div className="strip" aria-hidden="true">
            <div className="wrap strip-in">
              {productCards.map((card) => <span key={card.title}><LogoMark />{card.title}</span>)}
              <span><LogoMark />{ui.templatesTitle}</span>
              <span><LogoMark />{profile.role}</span>
            </div>
          </div>
        </section>

        <section id="solucoes" className="section wrap">
          <SectionHead index="01" title={ui.solutionsTitle} note={ui.solutionsNote} />
          <ul className="solutions">
            {productCards.map((card, index) => (
              <li key={card.title} className="solution">
                <p className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                <p className="solution-tagline">{card.tagline}</p>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul className="tags">{card.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="project-links">
                  <a href={card.href} {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{card.linkLabel} →</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre" className="section wrap">
          <SectionHead index="02" title={ui.aboutTitle} />
          <div className="about">
            <div className="prose">{about.map((text) => <p key={text}>{text}</p>)}</div>
            <dl className="facts">
              {ui.facts.map((f) => <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="formacao" className="section wrap">
          <SectionHead index="03" title={ui.educationTitle} note={ui.educationNote} />
          <div className="study-groups">
            <Study heading={ui.graduation} items={education} />
            <Study heading={ui.coursesTitle} items={courses} />
          </div>
        </section>

        <section id="habilidades" className="section wrap">
          <SectionHead index="04" title={ui.skillsTitle} />
          <div className="skills">
            {skillGroups.map((g, index) => (
              <article key={g.title}>
                <p className="card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</p>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="processo" className="section wrap">
          <SectionHead index="05" title={copy.processTitle} note={ui.solutionsNote} />
          <ol className="product-steps">
            {copy.steps.map((step) => <li key={step.title}><strong>{step.title}</strong>{step.text}</li>)}
          </ol>
        </section>

        <section id="projetos" className="section wrap">
          <SectionHead index="06" title={ui.projectsTitle} />
          <Projects projects={projects} key={lang} />
        </section>

        <section id="templates" className="section wrap">
          <SectionHead index="07" title={ui.templatesTitle} note={ui.templatesNote} />
          <Templates templates={templates} key={lang} />
        </section>

        <section id="desafios" className="section wrap">
          <SectionHead index="08" title={ui.challengesTitle} note={ui.challengesNote} />
          <ul className="projects">
            {challenges.map((c) => (
              <li key={c.title} className="project">
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <ul className="tags">{c.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="project-links"><a href={c.repo} target="_blank" rel="noopener noreferrer">{ui.seeCode}</a></div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contato" className="contact-band">
          <div className="wrap contact">
            <p className="eyebrow"><LogoMark />CodariaDev — {profile.location}</p>
            <h2>{ui.contactTitle}</h2>
            <p>{ui.contactText}</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="cta">
              <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{ui.whatsappCta}</a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-in">
          <p><LogoMark /> © {new Date().getFullYear()} Codaria Desenvolvimento Web. {ui.footer}</p>
          <p>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.x} target="_blank" rel="noopener noreferrer">X</a>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
