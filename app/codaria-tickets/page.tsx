import type { Metadata } from "next";
import ProductLanding, { type ProductLandingData } from "@/components/ProductLanding";

const siteUrl = "https://codariadev.vercel.app";
const url = `${siteUrl}/codaria-tickets`;
const title = "Venda de Ingressos Online com QR Code | CodariaTickets";
const description =
  "Sistema de venda de ingressos online para produtoras e eventos: Pix e cartão pelo Mercado Pago da sua empresa, QR code único por ingresso, portaria com scanner pelo celular e conferência de documento. Contratação por evento.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "venda de ingressos online",
    "sistema de ingressos com QR code",
    "bilheteria online para eventos",
    "controle de acesso portaria QR code",
    "vender ingresso Pix",
    "sistema para produtora de eventos",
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
        url: `${siteUrl}/assets/produtos/codariatickets-evento.webp`,
        width: 1600,
        height: 1075,
        alt: "Página de venda de ingressos do CodariaTickets com lotes e preços",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@codariadev",
    creator: "@codariadev",
    title,
    description,
    images: [`${siteUrl}/assets/produtos/codariatickets-evento.webp`],
  },
};

const faq = [
  {
    question: "O dinheiro dos ingressos cai na conta de quem?",
    answer:
      "Direto na conta Mercado Pago da sua produtora. O sistema usa a conta da sua empresa para receber Pix e cartão, então a bilheteria é sua desde a primeira venda, sem esperar repasse de plataforma.",
  },
  {
    question: "Como a portaria valida o ingresso?",
    answer:
      "Pelo celular. O porteiro faz login, aponta a câmera para o QR code do cliente, confere nome e documento na tela e confirma a entrada. Cada ingresso só entra uma vez: a segunda leitura mostra que já foi utilizado, com horário.",
  },
  {
    question: "E se o cliente compartilhar o QR code com outra pessoa?",
    answer:
      "O ingresso é nominal e pede CPF na compra. Na portaria, os dados aparecem antes da confirmação para conferência com o documento. E mesmo que o código circule, só a primeira leitura libera a entrada.",
  },
  {
    question: "Preciso de CNPJ para usar?",
    answer:
      "Para receber pelo Mercado Pago você usa a conta da sua produtora, nas condições da sua conta. Na conversa de contratação eu confirmo o que é necessário para o seu tipo de evento.",
  },
  {
    question: "Como é cobrado o serviço?",
    answer:
      "A contratação é por evento: combinamos uma taxa de configuração e operação e, se fizer sentido, um valor por ingresso vendido. Tudo fechado antes, com relatório de vendas transparente para os dois lados. O sistema gera a cobrança da minha taxa separada da bilheteria.",
  },
  {
    question: "Vocês acompanham o evento no dia?",
    answer:
      "Sim. Na contratação por evento eu configuro lotes e preços, gero os logins da equipe de portaria e acompanho a operação. Você cuida do evento; a bilheteria e o acesso ficam comigo.",
  },
];

const data: ProductLandingData = {
  eyebrow: "CodariaTickets · Ingressos para produtoras e eventos",
  title: "Venda ingressos online e controle a portaria pelo celular",
  lead: "O CodariaTickets cuida da bilheteria do seu evento do início ao fim: venda com Pix e cartão, ingresso com QR code único, e portaria validando pelo celular com conferência de documento. O dinheiro cai direto na conta da sua produtora — sem depender de repasse de plataforma.",
  whatsappUrl:
    "https://wa.me/5548920048026?text=" +
    encodeURIComponent("Olá, Lucas! Quero conhecer o CodariaTickets para o meu evento."),
  ctaLabel: "Falar sobre meu evento no WhatsApp",
  screenshotsTitle: "Veja o sistema por dentro",
  screenshotsNote: "Telas reais do CodariaTickets com um evento fictício de demonstração.",
  screenshots: [
    {
      src: "/assets/produtos/codariatickets-evento.webp",
      alt: "Página de venda do evento no CodariaTickets com lotes de ingresso, preços e quantidades disponíveis",
      caption: "Página de venda: lotes com preço e quantidade controlados, sem vender além do lote.",
      width: 1600,
      height: 1075,
    },
    {
      src: "/assets/produtos/codariatickets-ingresso.webp",
      alt: "Ingresso digital do CodariaTickets com QR code único, nome do comprador e CPF mascarado",
      caption: "Ingresso no celular do cliente: QR code único e nominal, com CPF conferido na entrada.",
      width: 860,
      height: 1760,
    },
    {
      src: "/assets/produtos/codariatickets-portaria.webp",
      alt: "Portaria do CodariaTickets mostrando dados do comprador para conferência de documento antes de confirmar a entrada",
      caption: "Portaria: o porteiro confere nome e documento na tela antes de confirmar a entrada.",
      width: 860,
      height: 1760,
    },
    {
      src: "/assets/produtos/codariatickets-painel.webp",
      alt: "Painel da produtora no CodariaTickets com receita, pedidos pagos, ingressos vendidos e check-ins",
      caption: "Painel da produtora: receita, ingressos vendidos e check-ins acompanhados em tempo real.",
      width: 1600,
      height: 1075,
    },
  ],
  benefitsTitle: "Por que produtoras contratam",
  benefits: [
    {
      title: "Bilheteria na sua conta",
      text: "Pix e cartão pelo Mercado Pago da sua empresa. Vendeu, caiu. Sem esperar o fechamento de uma plataforma para receber.",
    },
    {
      title: "Portaria rápida e segura",
      text: "Scanner pelo celular do porteiro, dados do comprador na tela para conferir o documento e baixa com um toque.",
    },
    {
      title: "Ingresso que não duplica",
      text: "QR code único e nominal, com CPF na compra. Segunda leitura do mesmo código é barrada na hora, com horário registrado.",
    },
    {
      title: "Operação acompanhada",
      text: "Configuração, lotes, logins da equipe e suporte no dia do evento direto com o desenvolvedor do sistema.",
    },
  ],
  featuresTitle: "Como o sistema trabalha pelo seu evento",
  features: [
    {
      title: "Página de venda do evento",
      text: "Tipos de ingresso e lotes com preço e quantidade controlados: o sistema não vende além do lote e reserva o ingresso enquanto o pagamento não confirma.",
    },
    {
      title: "Pix e cartão via Mercado Pago",
      text: "Pagamento online na conta da sua produtora, com confirmação automática e ingresso gerado assim que o pagamento aprova.",
    },
    {
      title: "QR code único por ingresso",
      text: "Cada ingresso tem código próprio e página individual. O cliente apresenta no celular, sem imprimir nada.",
    },
    {
      title: "Portaria com scanner e documento",
      text: "Leitura pela câmera, conferência de nome e CPF/RG antes de confirmar a entrada, e registro de quem validou.",
    },
    {
      title: "Logins para a equipe de portaria",
      text: "Sua produtora gera acessos só de validação para cada porteiro, sem expor vendas, preços ou configurações.",
    },
    {
      title: "Relatórios em tempo real",
      text: "Ingressos vendidos por lote, receita e check-ins acompanhados durante a venda e na noite do evento.",
    },
  ],
  stepsTitle: "Como funciona a contratação",
  steps: [
    {
      title: "Conversa sobre o evento",
      text: "Você me conta data, capacidade, tipos de ingresso e lotes. Eu passo as condições fechadas, sem surpresa depois.",
    },
    {
      title: "Configuração completa",
      text: "Monto a página de venda, conecto o Mercado Pago da sua produtora, configuro lotes e gero os logins da portaria.",
    },
    {
      title: "Venda e noite do evento",
      text: "Você divulga o link, acompanha as vendas em tempo real e a portaria valida pelo celular, com meu suporte na operação.",
    },
  ],
  plansTitle: "Modelo de contratação",
  plans: [
    {
      name: "Por evento",
      price: "Sob consulta",
      period: "por evento",
      items: [
        "Configuração completa da bilheteria",
        "Venda com Pix e cartão na sua conta",
        "QR code e portaria com scanner",
        "Logins para a equipe de portaria",
        "Relatórios de venda e check-in",
        "Suporte na noite do evento",
      ],
    },
    {
      name: "Eventos recorrentes",
      price: "Condições especiais",
      period: "para produtoras parceiras",
      items: [
        "Tudo do modelo por evento",
        "Configuração reaproveitada entre edições",
        "Histórico de vendas por evento",
        "Prioridade de agenda e suporte",
      ],
    },
  ],
  plansNote:
    "Os valores são fechados antes do evento, conforme capacidade e operação. A taxa do serviço é cobrada separada da bilheteria, com relatório transparente de ingressos vendidos — o dinheiro dos ingressos nunca passa pela minha conta.",
  faqTitle: "Perguntas frequentes",
  faq,
  finalTitle: "Tem um evento chegando?",
  finalText:
    "Me chama no WhatsApp com a data e o tamanho do evento que eu passo as condições e mostro o sistema funcionando — da venda à portaria.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "CodariaTickets",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url,
      description,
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
        { "@type": "ListItem", position: 2, name: "CodariaTickets", item: url },
      ],
    },
  ],
};

export default function CodariaTicketsPage() {
  return <ProductLanding data={data} />;
}
