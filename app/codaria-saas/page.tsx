import type { Metadata } from "next";
import ProductLanding, { type ProductLandingData } from "@/components/ProductLanding";

const siteUrl = "https://codariadev.vercel.app";
const url = `${siteUrl}/codaria-saas`;
const title = "Sistema de Gestão para Barbearia e Salão | Codaria SaaS";
const description =
  "Sistema de gestão para barbearias e salões de beleza: agendamento online, clientes, financeiro, PDV com estoque, comissões e filiais. Planos a partir de R$ 200/mês, com configuração e suporte direto do desenvolvedor.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "sistema de gestão para barbearia",
    "sistema para salão de beleza",
    "agendamento online barbearia",
    "software para barbearia",
    "controle financeiro barbearia",
    "PDV para salão de beleza",
  ],
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    url,
    siteName: "CodariaDev",
    images: [
      {
        url: `${siteUrl}/assets/produtos/codaria-saas-agenda.webp`,
        width: 1600,
        height: 925,
        alt: "Agenda do dia no Codaria SaaS, sistema de gestão para barbearia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@codariadev",
    creator: "@codariadev",
    title,
    description,
    images: [`${siteUrl}/assets/produtos/codaria-saas-agenda.webp`],
  },
};

const faq = [
  {
    question: "Preciso instalar alguma coisa no computador?",
    answer:
      "Não. O Codaria SaaS funciona no navegador, no computador, tablet ou celular. Você acessa com login e senha de onde estiver, e os dados ficam guardados na nuvem com backup.",
  },
  {
    question: "Serve para quem tem mais de uma unidade?",
    answer:
      "Sim. No plano Profissional você cadastra várias filiais com o mesmo nome do negócio, cada uma com sua agenda e seu caixa, e os profissionais podem atender em mais de uma unidade.",
  },
  {
    question: "Como funciona a cobrança da mensalidade?",
    answer:
      "A mensalidade é fixa conforme o plano contratado e pode ser paga por Pix ou cartão. Também existe a opção de cobrança recorrente no cartão, para você não precisar lembrar do vencimento.",
  },
  {
    question: "O sistema manda mensagem automática no WhatsApp?",
    answer:
      "Existe um módulo de WhatsApp contratado à parte por R$ 49/mês. A ativação depende da aprovação e das regras da Meta para o número da sua empresa, e o custo das mensagens é cobrado pela própria Meta. Na conversa de contratação eu explico exatamente como funciona no seu caso, sem promessa vazia.",
  },
  {
    question: "Quem configura o sistema para mim?",
    answer:
      "Eu mesmo. Na contratação, cadastro sua empresa, serviços, profissionais e horários, e deixo tudo pronto para usar. O suporte é direto comigo, o desenvolvedor do sistema, sem fila de atendimento genérico.",
  },
];

const data: ProductLandingData = {
  eyebrow: "Codaria SaaS · Gestão para barbearias e salões",
  title: "Chega de planilha e caderno no seu negócio",
  lead: "O Codaria SaaS reúne agendamento, clientes, financeiro, vendas e comissões em um sistema só, feito para barbearias e salões de beleza. Você sabe quanto entrou no caixa hoje, quem está na agenda amanhã e quanto cada profissional tem a receber — sem fechar o dia na calculadora.",
  whatsappUrl:
    "https://wa.me/5548920048026?text=" +
    encodeURIComponent("Olá, Lucas! Quero conhecer o Codaria SaaS para minha barbearia/salão."),
  ctaLabel: "Pedir uma demonstração no WhatsApp",
  screenshotsTitle: "Veja o sistema por dentro",
  screenshotsNote: "Telas de demonstração com dados de exemplo de uma barbearia fictícia.",
  screenshots: [
    {
      src: "/assets/produtos/codaria-saas-agenda.webp",
      alt: "Agenda do dia do Codaria SaaS com horários, clientes, serviços, profissionais e caixa do dia",
      caption: "Agenda do dia: horários por profissional, status de cada atendimento e o caixa do dia no topo.",
      width: 1600,
      height: 925,
    },
    {
      src: "/assets/produtos/codaria-saas-financeiro.webp",
      alt: "Financeiro do Codaria SaaS com receita do mês, despesas, comissões por profissional e lançamentos",
      caption: "Financeiro: receita, despesas e comissão de cada profissional calculadas sem planilha.",
      width: 1600,
      height: 925,
    },
    {
      src: "/assets/produtos/codaria-saas-pdv.webp",
      alt: "PDV do Codaria SaaS vendendo serviço e produto na mesma conta, com estoque e pagamento por Pix",
      caption: "PDV: serviço e produto na mesma conta, com baixa no estoque e lançamento no caixa na hora.",
      width: 1600,
      height: 925,
    },
  ],
  benefitsTitle: "O que muda no seu dia a dia",
  benefits: [
    {
      title: "Agenda sem furo",
      text: "Horários organizados por profissional, sem conflito de agendamento e sem depender da memória de quem está na recepção.",
    },
    {
      title: "Caixa fechado em minutos",
      text: "Cada atendimento e cada produto vendido entram no financeiro na hora. No fim do dia, o total já está calculado.",
    },
    {
      title: "Comissão sem discussão",
      text: "A comissão de cada profissional é calculada automaticamente por atendimento e por serviço, do jeito que você combinou com a equipe.",
    },
    {
      title: "Suporte de quem fez o sistema",
      text: "Você fala direto com o desenvolvedor. Ajuste, dúvida ou problema: resolve com quem conhece cada tela do produto.",
    },
  ],
  featuresTitle: "Tudo que o sistema faz",
  features: [
    {
      title: "Agendamento completo",
      text: "Agenda por profissional e por filial, com clientes, serviços, duração e status de cada atendimento.",
    },
    {
      title: "Clientes organizados",
      text: "Cadastro com histórico de atendimentos para você saber quem é fiel, quem sumiu e o que cada um costuma fazer.",
    },
    {
      title: "Financeiro e caixa do dia",
      text: "Entradas, despesas e fechamento diário sem planilha paralela. No plano Profissional, relatórios completos do período.",
    },
    {
      title: "PDV e estoque",
      text: "Venda de produtos no balcão junto com o serviço, com baixa automática no estoque e registro no caixa.",
    },
    {
      title: "Filiais no mesmo sistema",
      text: "Várias unidades com o mesmo nome, agenda e caixa separados, e profissionais atendendo onde forem necessários.",
    },
    {
      title: "Modo recepcionista",
      text: "A recepção agenda, vende e consulta clientes sem enxergar relatórios, configurações e dados sensíveis do dono.",
    },
  ],
  stepsTitle: "Como funciona a contratação",
  steps: [
    {
      title: "Conversa e demonstração",
      text: "Você me chama no WhatsApp, eu mostro o sistema funcionando e entendo como sua barbearia ou salão trabalha hoje.",
    },
    {
      title: "Configuração completa",
      text: "Cadastro sua empresa, filiais, serviços, profissionais e horários. Você recebe o acesso pronto para usar.",
    },
    {
      title: "Uso com suporte direto",
      text: "Mensalidade fixa do plano escolhido e suporte direto comigo para dúvidas, ajustes e evolução do sistema.",
    },
  ],
  plansTitle: "Planos",
  plans: [
    {
      name: "Essencial",
      price: "R$ 200",
      period: "/mês",
      items: [
        "Uma unidade, até 2 profissionais ativos",
        "Agendamento, clientes e serviços",
        "Financeiro com caixa do dia",
        "Modo recepcionista",
        "Suporte direto do desenvolvedor",
      ],
    },
    {
      name: "Profissional",
      price: "R$ 350",
      period: "/mês",
      items: [
        "Filiais ilimitadas e equipe sem limite",
        "Tudo do plano Essencial",
        "Produtos, PDV e controle de estoque",
        "Relatórios completos e comissões",
        "Suporte direto do desenvolvedor",
      ],
    },
    {
      name: "Módulo WhatsApp",
      price: "R$ 49",
      period: "/mês",
      items: [
        "Módulo adicional a qualquer plano",
        "Confirmação e lembrete de agendamento",
        "Ativação conforme regras da Meta",
        "Custo de mensagens cobrado pela Meta",
      ],
    },
  ],
  plansNote:
    "Implantação configurada por mim, com valor combinado conforme o tamanho da operação e possibilidade de parcelamento. Sem fidelidade escondida: as condições são fechadas na conversa, antes de qualquer pagamento.",
  faqTitle: "Perguntas frequentes",
  faq,
  finalTitle: "Quer ver o sistema funcionando com a cara do seu negócio?",
  finalText:
    "Me chama no WhatsApp que eu faço uma demonstração rápida, tiro suas dúvidas e passo as condições para a sua barbearia ou salão — sem compromisso.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Codaria SaaS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      description,
      offers: [
        { "@type": "Offer", name: "Plano Essencial", price: "200", priceCurrency: "BRL" },
        { "@type": "Offer", name: "Plano Profissional", price: "350", priceCurrency: "BRL" },
      ],
      author: { "@type": "Person", name: "Lucas Eduardo Alves", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Portfólio", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Codaria SaaS", item: url },
      ],
    },
  ],
};

export default function CodariaSaasPage() {
  return <ProductLanding data={data} />;
}
