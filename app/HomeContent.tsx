import Image from "next/image";
import LogoMark from "@/components/LogoMark";

const whatsappUrl =
  "https://wa.me/5548920048026?text=" +
  encodeURIComponent("Olá, Lucas! Vi seu portfólio e gostaria de conversar.");

const cases = [
  {
    index: "01",
    kind: "Trabalho para cliente",
    title: "Luisa Reis — Do Lead ao Cliente",
    problem: "Vender o e-book de uma estrategista comercial com uma página à altura da marca dela.",
    build: "Landing page criada do zero a partir da identidade visual da marca: oferta, FAQ, checkout configurável, menu mobile e contato direto, publicada com domínio próprio.",
    result: "Página no ar em luisareis.com.br, responsiva e pronta para receber o tráfego das campanhas dela.",
    href: "https://www.luisareis.com.br",
    linkLabel: "Ver a página no ar",
  },
  {
    index: "02",
    kind: "Sistema próprio",
    title: "codaria-saas",
    problem: "Barbearias e salões presos em caderno e planilha para agenda, clientes e dinheiro.",
    build: "Sistema de gestão completo: agendamento, clientes, financeiro, PDV com estoque, comissões e filiais, com cobrança recorrente integrada.",
    result: "Produto em produção, contratado e configurado direto comigo, sem fila de suporte genérico.",
    href: "https://codariadev-vitrine.vercel.app/sistemas#codaria-saas",
    linkLabel: "Ver na vitrine de sistemas",
  },
  {
    index: "03",
    kind: "Sistema próprio",
    title: "CodariaFood",
    problem: "Restaurante e padaria precisam operar PDV, cozinha e garçom sem depender da internet.",
    build: "Sistema offline-first com PDV, tela de cozinha e app do garçom, sincronizando com a nuvem quando a conexão volta.",
    result: "Operação completa construída e em teste, no mesmo modelo de contratação dos outros sistemas Codaria.",
    href: "https://codariadev-vitrine.vercel.app/sistemas#codariafood",
    linkLabel: "Ver na vitrine de sistemas",
  },
  {
    index: "04",
    kind: "Sistema próprio",
    title: "CodariaTickets",
    problem: "Produtora de eventos vendendo ingresso sem controle de portaria nem do próprio dinheiro.",
    build: "Venda online com QR code nominal e conferência de documento na portaria pelo celular, com o pagamento caindo direto na conta da produtora.",
    result: "Da venda à portaria em um sistema só, com bilheteria na conta de quem produz o evento.",
    href: "https://codariadev-vitrine.vercel.app/sistemas#codariatickets",
    linkLabel: "Ver na vitrine de sistemas",
  },
  {
    index: "05",
    kind: "Sistema próprio",
    title: "Cardápio digital",
    problem: "Restaurante e lanchonete recebendo pedido bagunçado, sem cardápio próprio para compartilhar.",
    build: "Cardápio multi-tenant: cada loja com seu link e QR code, categorias, carrinho e pedido finalizado no WhatsApp da loja, com painel do dono.",
    result: "O cliente monta o pedido sozinho e a loja recebe tudo organizado na conversa.",
    href: "https://codariadev-vitrine.vercel.app/sistemas#cardapio-digital",
    linkLabel: "Ver na vitrine de sistemas",
  },
];

const stack = ["Next.js e React", "TypeScript", "PostgreSQL", "Pagamentos online", "SEO técnico", "Vercel"];

export default function HomeContent() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="header">
        <div className="wrap header-in">
          <a href="#topo" className="brand" aria-label="CodariaDev — início">
            <LogoMark />
            <span className="brand-name">Codaria<span>Dev</span></span>
          </a>
          <nav className="nav" aria-label="Seções">
            <a href="#trabalhos">Trabalhos</a>
            <a href="#vitrines">Vitrines</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato</a>
          </nav>
          <a className="btn btn-sm" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Falar comigo</a>
        </div>
      </header>
      <main id="conteudo">
        <section id="topo" className="hero-band">
          <div className="wrap hero">
            <div className="hero-text">
              <p className="eyebrow"><LogoMark />@codariadev — Palhoça/SC</p>
              <h1>Eu construo o sistema que a tua empresa usa <em>todos os dias</em>.</h1>
              <p className="lead">
                Sou Lucas Eduardo Alves, desenvolvedor full-stack em Palhoça/SC. Faço landing pages
                e sistemas completos — do banco de dados à tela que o teu cliente vê — e mantenho
                produtos próprios rodando em produção.
              </p>
              <div className="cta">
                <a className="btn" href="#trabalhos">Ver trabalhos selecionados</a>
                <a className="btn btn-ghost" href="#vitrines">Ver as vitrines</a>
              </div>
              <ul className="hero-socials">
                <li><a href="https://github.com/codariadev" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://www.instagram.com/codariadev" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li><a href="https://x.com/codariadev" target="_blank" rel="noopener noreferrer">X</a></li>
                <li><a href="https://www.linkedin.com/in/lucasealves/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              </ul>
            </div>
            <figure className="hero-photo">
              <Image src="/assets/profile.jpg" alt="Foto de Lucas Eduardo Alves" width={720} height={900} priority />
              <figcaption><strong>Lucas Eduardo Alves</strong><span>Desenvolvedor full-stack — Palhoça/SC</span></figcaption>
            </figure>
          </div>
        </section>

        <section id="trabalhos" className="section wrap">
          <div className="section-head">
            <p className="section-index" aria-hidden="true">01</p>
            <div>
              <h2>Trabalhos selecionados</h2>
              <p className="section-note">Caso a caso: o problema, o que eu construí e onde isso está hoje.</p>
            </div>
          </div>
          <ul className="cases">
            {cases.map((item) => (
              <li key={item.title} className="case">
                <p className="case-top"><span aria-hidden="true">{item.index}</span>{item.kind}</p>
                <h3>{item.title}</h3>
                <dl>
                  <div><dt>Problema</dt><dd>{item.problem}</dd></div>
                  <div><dt>Construção</dt><dd>{item.build}</dd></div>
                  <div><dt>Resultado</dt><dd>{item.result}</dd></div>
                </dl>
                <a className="case-link" href={item.href} target="_blank" rel="noopener noreferrer">{item.linkLabel} →</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="vitrines" className="section wrap">
          <div className="section-head">
            <p className="section-index" aria-hidden="true">02</p>
            <div>
              <h2>Quer um desses para a tua empresa?</h2>
              <p className="section-note">O portfólio prova quem eu sou. Quem vende é a vitrine — entra e vê como ficaria com o nome da tua empresa.</p>
            </div>
          </div>
          <div className="bridges">
            <a className="bridge bridge-lp" href="https://codariadev-vitrine.vercel.app" target="_blank" rel="noopener noreferrer">
              <p className="bridge-kind">Vitrine de landing pages</p>
              <h3>Uma página que apresenta a tua empresa e chama o cliente para conversar</h3>
              <p>Modelos por setor, prontos para personalizar com o nome, as cores e os serviços da tua empresa.</p>
              <span className="bridge-cta">Ver modelos de landing page →</span>
            </a>
            <a className="bridge bridge-sistemas" href="https://codariadev-vitrine.vercel.app/sistemas" target="_blank" rel="noopener noreferrer">
              <p className="bridge-kind">Vitrine de sistemas</p>
              <h3>Agenda, PDV, ingressos e cardápio: sistema pronto, configurado para ti</h3>
              <p>Os sistemas Codaria que tu viste nos casos acima, apresentados para contratação direta comigo.</p>
              <span className="bridge-cta">Ver os sistemas Codaria →</span>
            </a>
          </div>
        </section>

        <section id="sobre" className="section wrap">
          <div className="section-head">
            <p className="section-index" aria-hidden="true">03</p>
            <div><h2>Sobre</h2></div>
          </div>
          <div className="about">
            <div className="prose">
              <p>
                Programo há mais de 4 anos, autodidata, e gosto de transformar ideia em produto que
                as pessoas realmente conseguem usar. Comecei pelo web design e hoje construo
                aplicações completas, com banco, pagamento e deploy — e respondo por elas depois
                que entram no ar.
              </p>
              <p>
                Meu processo é direto: entendo como a empresa trabalha, construo em cima disso,
                mostro funcionando e ajusto com o uso real. Sem promessa que eu não possa cumprir.
              </p>
            </div>
            <div className="stack-box">
              <h3>Stack do dia a dia</h3>
              <ul className="tags">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3>Como eu trabalho</h3>
              <ol className="process">
                <li><strong>Conversa</strong>Entendo o problema antes de escrever código.</li>
                <li><strong>Construção</strong>Entrego funcionando, não só bonito no print.</li>
                <li><strong>Acompanhamento</strong>Suporte direto comigo, sem fila genérica.</li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contato" className="contact-band">
          <div className="wrap contact">
            <p className="eyebrow"><LogoMark />CodariaDev — Palhoça/SC</p>
            <h2>Vamos conversar sobre o teu projeto?</h2>
            <p>Me chama no WhatsApp ou manda um e-mail. Respondo eu mesmo.</p>
            <div className="cta">
              <a className="btn" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
              <a className="btn btn-ghost" href="mailto:codariadev@protonmail.com">codariadev@protonmail.com</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-in">
          <p><LogoMark /> © {new Date().getFullYear()} Lucas Eduardo Alves — CodariaDev, Palhoça/SC.</p>
          <p>
            <a href="https://github.com/codariadev" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.instagram.com/codariadev" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://x.com/codariadev" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://www.linkedin.com/in/lucasealves/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:codariadev@protonmail.com">codariadev@protonmail.com</a>
          </p>
        </div>
      </footer>
    </>
  );
}
