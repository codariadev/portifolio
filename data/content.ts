export type Language = "pt" | "en";

export const content = {
  pt: {
    profile: {
      welcome: "Olá, meu nome é",
      name: "Lucas Eduardo Alves",
      role: "Desenvolvedor Full-Stack",
      headline: "Sistemas rápidos, APIs robustas e arquiteturas feitas para durar.",
      intro:
        "Desenvolvo aplicações web com foco em performance, usabilidade e design. Construo sistemas completos com Next.js, React e TypeScript, banco PostgreSQL, pagamentos online e SEO técnico — incluindo produtos próprios por contratação para barbearias, salões e produtoras de eventos.",
      location: "Palhoça/SC, Brasil",
      whatsapp: "5548920048026",
      email: "codariadev@protonmail.com",
      linkedin: "https://www.linkedin.com/in/lucasealves/",
      github: "https://github.com/codariadev",
      x: "https://x.com/codariadev",
      instagram: "https://www.instagram.com/codariadev",
      photo: "/assets/profile.jpg",
    },
    about: [
      "Programo há mais de 4 anos e gosto de transformar ideias em produtos que as pessoas realmente conseguem usar. Comecei pelo web design, com HTML, CSS e JavaScript, e evolui para aplicações completas em React, Next.js e Angular.",
      "Também desenvolvo apps mobile com React Native, automações e dashboards com Python, e integrações com Firebase. Sou curioso por natureza e estou sempre buscando um jeito mais simples e sólido de resolver um problema.",
    ],
    education: [
      {
        title: "Engenharia de Software",
        institution: "UFBRA",
        pInit: "2026",
        pEnd: "2030",
        progress: 12,
        status: "andamento" as const,
        description:
          "Graduação com ênfase em todo o ciclo de vida do software, da análise de requisitos à entrega. Inclui lógica de programação, estruturas de dados, orientação a objetos, banco de dados, engenharia de requisitos, arquitetura e padrões de projeto, qualidade e testes, e gestão de projetos com metodologias ágeis.",
      },
    ],
    courses: [
      {
        title: "OKR - Objectives and Key Results",
        institution: "FM2S Educação e Consultoria",
        pInit: "2025",
        pEnd: "2025",
        status: "concluido" as const,
        progress: 100,
        description:
          "Framework de gestão ágil que conecta a estratégia da empresa à execução das equipes. Ele funciona através de duas frentes: Objetivos, que definem para onde ir de forma inspiradora, e Resultados-Chave (KRs), que são metas quantitativas para medir o sucesso. O foco é priorizar a entrega de valor e gerar resultados reais, em vez de apenas cumprir tarefas.",
        link: "https://ead.fm2s.com.br/verify/46b5dea324d631f46252666770717758cdf674ed",
      },
    ],
    projects: [
      {
        title: "Luisa Reis — Landing Page do E-book Do Lead ao Cliente",
        status: true,
        description:
          "Landing page de vendas para o e-book de uma estrategista comercial, criada do zero com base na identidade visual da marca. Totalmente responsiva, com navegação por âncoras, menu mobile, seção de oferta com checkout configurado por variável de ambiente, FAQ e rodapé com contatos e mensagem pré-preenchida no WhatsApp. Publicada na Vercel com domínio próprio.",
        category: "Web" as const,
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4", "Vercel"],
        repo: "https://github.com/codariadev/luisa-reis-lp",
        demo: "https://www.luisareis.com.br",
        version: "v1.0.0",
      },
      {
        title: "Cardápio Digital — Pedido pelo WhatsApp",
        status: true,
        description:
          "Cardápio digital multi-tenant para restaurantes e lanchonetes: cada estabelecimento tem seu link próprio para QR code, com categorias, produtos com foto e preço, carrinho e pedido finalizado no WhatsApp da loja. Painel do dono para editar produtos, preços, disponibilidade e dados do estabelecimento.",
        category: "Web" as const,
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        repo: "https://github.com/codariadev/cardapio-digital",
      },
      {
        title: "Producer / Consumer com Node.js + RabbitMQ",
        status: true,
        description: "Dois microsserviços Node.js que se comunicam de forma assíncrona por uma fila RabbitMQ e testes unitários.",
        category: "APIs" as const,
        stack: ["Node.js", "RabbitMQ", "Docker"],
        repo: "https://github.com/codariadev/rabbitmq",
      },
      {
        title: "Debt Management API",
        status: true,
        description:
          "API RESTful profissional para gerenciamento e controle de dívidas, construída com Node.js, TypeScript, Express, Prisma ORM e PostgreSQL, utilizando Docker para containerização.",
        category: "APIs" as const,
        stack: ["Node.js", "TypeScript", "Express", "Prisma ORM", "PostgreSQL", "Zod", "Docker", "Swagger/OpenAPI"],
        repo: "https://github.com/codariadev/debt-api",
      },
      {
        title: "SincroAlign CRM Inteligente",
        status: false,
        description:
          "O SincroAlign é desenvolvido por CodariaDev e colaboradores com um objetivo principal: aprender na prática. Aqui o processo importa tanto quanto o resultado, então erros, refatorações e experimentos fazem parte da proposta.",
        category: "Web" as const,
        stack: ["Next.js", "HTML", "CSS"],
        repo: "https://github.com/codariadev/projeto-estudo-main",
      },
      {
        title: "LavaFlow",
        status: true,
        description:
          "Sistema web multiempresa para gestão e agendamento de lava-jatos. Conta com painéis por perfil (cliente, lavador, administrador e master), login com e-mail ou Google, notificações push quando a lavagem é concluída e arquivamento diário automático dos serviços em um histórico.",
        category: "Web" as const,
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Firebase Auth",
          "Firestore",
          "Firebase Cloud Messaging",
          "Firebase Admin",
          "Vercel",
        ],
        repo: "https://github.com/codariadev/lavaflow-app",
      },
      {
        title: "Dashboard de Vendas",
        status: true,
        description:
          "Dashboard interativo de vendas a partir de planilhas Excel. Calcula o faturamento automaticamente, exibe indicadores como faturamento total e ticket médio, gráficos por produto e por dia, filtros por período e produto, e permite exportar os dados filtrados em CSV.",
        category: "Web" as const,
        stack: ["Python", "Streamlit", "Pandas", "Plotly", "openpyxl"],
        repo: "https://github.com/codariadev/dashboard_vendas",
        demo: "https://dashboardvendas-nwfekbrxlabmuhe2ntdwrw.streamlit.app/",
      },
      {
        title: "SecurusAuth",
        status: false,
        description:
          "API RESTful de autenticação e autorização desenvolvida em FastAPI com Python 3.14. Conta com hashing de senhas seguro usando bcrypt, emissão e validação de tokens JWT (Bearer), validação de schemas com Pydantic e documentação interativa com Swagger UI.",
        category: "APIs" as const,
        stack: ["Python", "FastAPI", "Pydantic", "JWT", "Uvicorn", "Bcrypt"],
        repo: "https://github.com/codariadev/securusauth",
      },
    ],
    templates: [
      {
        title: "Estética — Lumina Estética",
        description:
          "Template de landing page para estética, com agendamento pelo WhatsApp. Exemplo fictício, no mesmo padrão da landing da Luisa Reis: SEO, robots, sitemap, metadata e JSON-LD.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/estetica-01-desktop.png",
          mobile: "/assets/lps/estetica-01-mobile.png",
        },
      },
      {
        title: "Psicologia — Helena Vasques",
        description:
          "Template de landing page para psicologia, com agendamento de sessão pelo WhatsApp. Exemplo fictício (CRP). Sem depoimentos, sem preço e sem promessa de resultado, conforme as regras do CRP.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/psicologia-01-desktop.png",
          mobile: "/assets/lps/psicologia-01-mobile.png",
        },
      },
      {
        title: "Doceria — Forno da Amora",
        description:
          "Template de landing page para doceria, com vitrine e pedido pelo WhatsApp. Exemplo fictício em Pagani, Palhoça. Bolos de encomenda, doces de vitrine e café.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/doceria-01-desktop.png",
          mobile: "/assets/lps/doceria-01-mobile.png",
        },
      },
      {
        title: "Buffet — Quilo do Cais",
        description:
          "Template de landing page para buffet e marmitaria, com cardápio do dia, marmitas e orçamento de eventos pelo WhatsApp. Exemplo fictício no Centro de Palhoça.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/buffet-01-desktop.png",
          mobile: "/assets/lps/buffet-01-mobile.png",
        },
      },
      {
        title: "Restaurante — Brasa do Morro",
        description:
          "Template de landing page para restaurante, com cardápio e pedido por delivery pelo WhatsApp. Exemplo fictício em Pedra Branca, Palhoça. Brasa, massas e entrega no bairro.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/restaurante-01-desktop.png",
          mobile: "/assets/lps/restaurante-01-mobile.png",
        },
      },
      {
        title: "Prestadores de Serviço — Costa Elétrica",
        description:
          "Template de landing page para prestadores de serviço, com orçamento pelo WhatsApp e faixa de demonstração. Exemplo fictício: eletricista em Palhoça.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/prestadores-servico-01-desktop.png",
          mobile: "/assets/lps/prestadores-servico-01-mobile.png",
        },
      },
    ],
    challenges: [
      {
        title: "Weather API",
        description: "Site simples que consome uma API de previsão do tempo.",
        stack: ["JavaScript", "API REST", "Express 5", "CORS", "Vite", "Vercel"],
        repo: "https://github.com/codariadev/desafio-st1",
      },
    ],
    solutions: [
      {
        title: "Codaria SaaS",
        tagline: "Sistema de gestão para barbearias e salões",
        description:
          "Agendamento, clientes, financeiro, PDV com estoque, comissões e filiais em um sistema só — sem planilha e sem caderno. Planos a partir de R$ 200/mês.",
        href: "/codaria-saas",
        stack: ["Agendamento online", "Financeiro e PDV", "Filiais", "Modo recepcionista"],
      },
      {
        title: "CodariaTickets",
        tagline: "Venda de ingressos online com QR code",
        description:
          "Sua produtora vende ingressos com Pix e cartão, o dinheiro cai direto na conta dela, e a portaria valida o QR code pelo celular conferindo o documento. Contratação por evento.",
        href: "/codaria-tickets",
        stack: ["Pix e cartão", "QR code único", "Portaria com scanner", "Relatórios de venda"],
      },
    ],
    skillGroups: [
      {
        title: "Frontend",
        text: "Interfaces responsivas, componentes reutilizáveis, performance e SEO técnico.",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Angular", "Vue", "HTML", "CSS", "JavaScript"],
      },
      {
        title: "Backend e dados",
        text: "APIs, autenticação e sessões, bancos relacionais e arquitetura SaaS multi-tenant.",
        items: ["Node.js", "PostgreSQL", "Neon", "Drizzle ORM", "Firebase", "Python", "Autenticação e sessões", "Multi-tenant / SaaS"],
      },
      {
        title: "Pagamentos e integrações",
        text: "Cobrança online, Pix, assinaturas e leitura de QR code pela câmera do celular.",
        items: ["Mercado Pago (Orders API)", "Pix", "Assinaturas recorrentes", "Webhooks", "QR code", "Scanner pela câmera"],
      },
      {
        title: "SEO e entrega",
        text: "Páginas rápidas que o Google encontra, deploy contínuo e versionamento organizado.",
        items: ["SEO técnico", "Metadata e Open Graph", "JSON-LD", "Sitemap e robots", "Vercel", "Git", "GitHub"],
      },
      {
        title: "Mobile",
        text: "Apps multiplataforma com uma única base de código.",
        items: ["React Native", "Expo"],
      },
    ],
    ui: {
      nav: [
        ["Sobre", "#sobre"],
        ["Formação", "#formacao"],
        ["Habilidades", "#habilidades"],
        ["Soluções", "#solucoes"],
        ["Projetos", "#projetos"],
        ["Templates", "#templates"],
        ["Desafios", "#desafios"],
      ],
      available: "Disponível para novos projetos",
      talkToMe: "Falar comigo",
      seeProjects: "Ver projetos",
      aboutTitle: "Sobre mim",
      educationTitle: "Formação",
      educationNote: "Cursos, treinamentos e formações acadêmicas.",
      graduation: "Graduação",
      coursesTitle: "Cursos e certificados",
      skillsTitle: "Habilidades",
      solutionsTitle: "Soluções por contratação",
      solutionsNote: "Produtos prontos, contratados direto comigo: eu configuro, acompanho e dou suporte. Conheça cada um na página de apresentação.",
      seeSolution: "Conhecer a solução",
      projectsTitle: "Projetos",
      templatesTitle: "Templates de Landing Page",
      templatesNote: "Landing pages prontas por setor, no padrão da landing da Luisa Reis. Os exemplos são fictícios; conteúdo e fotos são trocados para cada cliente.",
      challengesTitle: "Desafios",
      challengesNote: "Exercícios práticos para treinar e testar novas ideias.",
      contactTitle: "Vamos construir algo juntos?",
      contactText: "Conte sobre o seu projeto e eu respondo o quanto antes.",
      whatsappCta: "Chamar no WhatsApp",
      whatsappMessage: "Olá, Lucas! Vi seu portfólio e gostaria de conversar.",
      footer: "Todos os direitos reservados.",
      skip: "Ir para o conteúdo",
      filters: ["Todos", "Web", "APIs"],
      finished: "Finalizado",
      inProgress: "Em andamento",
      seeDemo: "Acessar site",
      seeCode: "Ver código",
      seeCertificate: "Ver certificado",
      ongoing: "Em andamento",
      completed: "Concluído",
      facts: [
        { value: `+${new Date().getFullYear() - 2022}`, label: "de experiência em programação" },
        { value: "", label: "projetos publicados" }, // preenchido com projects.length
        { value: "3", label: "frameworks frontend no dia a dia" },
      ],
    },
  },
  en: {
    profile: {
      welcome: "Hello, my name is",
      name: "Lucas Eduardo Alves",
      role: "Full-Stack Developer",
      headline: "Fast systems, robust APIs, and architectures built to last.",
      intro:
        "I develop web applications focused on performance, usability, and design. I build complete systems with Next.js, React, and TypeScript, PostgreSQL databases, online payments, and technical SEO — including my own hire-ready products for barbershops, salons, and event producers.",
      location: "Palhoça, Santa Catarina, Brazil",
      whatsapp: "5548920048026",
      email: "codariadev@protonmail.com",
      linkedin: "https://www.linkedin.com/in/lucasealves/",
      github: "https://github.com/codariadev",
      x: "https://x.com/codariadev",
      instagram: "https://www.instagram.com/codariadev",
      photo: "/assets/profile.jpg",
    },
    about: [
      "I've been programming for over 4 years and enjoy turning ideas into products that people can actually use. I started with web design using HTML, CSS, and JavaScript, and evolved into full applications with React, Next.js, and Angular.",
      "I also develop mobile apps with React Native, automations and dashboards with Python, and integrations with Firebase. I'm naturally curious and always looking for a simpler and more solid way to solve a problem.",
    ],
    education: [
      {
        title: "Software Engineering",
        institution: "UFBRA",
        pInit: "2026",
        pEnd: "2030",
        progress: 12,
        status: "andamento" as const,
        description:
          "Bachelor's degree with emphasis on the entire software lifecycle, from requirements analysis to delivery. Includes programming logic, data structures, object-oriented programming, databases, requirements engineering, architecture and design patterns, quality and testing, and project management with agile methodologies.",
      },
    ],
    courses: [
      {
        title: "OKR - Objectives and Key Results",
        institution: "FM2S Education and Consulting",
        pInit: "2025",
        pEnd: "2025",
        status: "concluido" as const,
        progress: 100,
        description:
          "Agile management framework that connects the company's strategy to team execution. It works through two fronts: Objectives, which define where to go in an inspiring way, and Key Results (KRs), which are quantitative goals to measure success. The focus is on prioritizing value delivery and generating real results, rather than just completing tasks.",
        link: "https://ead.fm2s.com.br/verify/46b5dea324d631f46252666770717758cdf674ed",
      },
    ],
    projects: [
      {
        title: "Luisa Reis — Sales Landing Page for the E-book Do Lead ao Cliente",
        status: true,
        description:
          "Sales landing page for a sales strategist's e-book, built from scratch following the brand's visual identity. Fully responsive, with anchor navigation, mobile menu, an offer section with checkout configured via environment variable, FAQ, and a footer with contacts and a prefilled WhatsApp message. Deployed on Vercel with a custom domain.",
        category: "Web" as const,
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4", "Vercel"],
        repo: "https://github.com/codariadev/luisa-reis-lp",
        demo: "https://www.luisareis.com.br",
        version: "v1.0.0",
      },
      {
        title: "Digital Menu — WhatsApp Ordering",
        status: true,
        description:
          "Multi-tenant digital menu for restaurants and snack bars: each business gets its own QR-code link with categories, products with photos and prices, a cart, and checkout through the store's WhatsApp. Owner panel to edit products, prices, availability, and business details.",
        category: "Web" as const,
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        repo: "https://github.com/codariadev/cardapio-digital",
      },
      {
        title: "Producer / Consumer with Node.js + RabbitMQ",
        status: true,
        description: "Two Node.js microservices that communicate asynchronously via a RabbitMQ queue, with unit tests.",
        category: "APIs" as const,
        stack: ["Node.js", "RabbitMQ", "Docker"],
        repo: "https://github.com/codariadev/rabbitmq",
      },
      {
        title: "Debt Management API",
        status: true,
        description:
          "Professional RESTful API for debt management and control, built with Node.js, TypeScript, Express, Prisma ORM, and PostgreSQL, using Docker for containerization.",
        category: "APIs" as const,
        stack: ["Node.js", "TypeScript", "Express", "Prisma ORM", "PostgreSQL", "Zod", "Docker", "Swagger/OpenAPI"],
        repo: "https://github.com/codariadev/debt-api",
      },
      {
        title: "SincroAlign Intelligent CRM",
        status: false,
        description:
          "SincroAlign is developed by CodariaDev and collaborators with one main goal: learning in practice. Here the process matters as much as the result, so errors, refactorings, and experiments are part of the proposal.",
        category: "Web" as const,
        stack: ["Next.js", "HTML", "CSS"],
        repo: "https://github.com/codariadev/projeto-estudo-main",
      },
      {
        title: "LavaFlow",
        status: true,
        description:
          "Multi-company web system for car wash management and scheduling. Features profile-based panels (client, washer, admin, and master), login with email or Google, push notifications when washing is completed, and automatic daily archiving of services into a history.",
        category: "Web" as const,
        stack: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Firebase Auth",
          "Firestore",
          "Firebase Cloud Messaging",
          "Firebase Admin",
          "Vercel",
        ],
        repo: "https://github.com/codariadev/lavaflow-app",
      },
      {
        title: "Sales Dashboard",
        status: true,
        description:
          "Interactive sales dashboard from Excel spreadsheets. Automatically calculates revenue, displays indicators such as total revenue and average ticket, charts by product and by day, filters by period and product, and allows exporting filtered data to CSV.",
        category: "Web" as const,
        stack: ["Python", "Streamlit", "Pandas", "Plotly", "openpyxl"],
        repo: "https://github.com/codariadev/dashboard_vendas",
        demo: "https://dashboardvendas-nwfekbrxlabmuhe2ntdwrw.streamlit.app/",
      },
      {
        title: "SecurusAuth",
        status: false,
        description:
          "RESTful authentication and authorization API developed in FastAPI with Python 3.14. Features secure password hashing using bcrypt, JWT token issuance and validation (Bearer), schema validation with Pydantic, and interactive documentation with Swagger UI.",
        category: "APIs" as const,
        stack: ["Python", "FastAPI", "Pydantic", "JWT", "Uvicorn", "Bcrypt"],
        repo: "https://github.com/codariadev/securusauth",
      },
    ],
    templates: [
      {
        title: "Beauty Salon — Lumina Estética",
        description:
          "Landing page template for beauty salons, with WhatsApp booking. Fictional example, following the same standard as the Luisa Reis landing page: SEO, robots, sitemap, metadata and JSON-LD.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/estetica-01-desktop.png",
          mobile: "/assets/lps/estetica-01-mobile.png",
        },
      },
      {
        title: "Psychology — Helena Vasques",
        description:
          "Landing page template for psychology practices, with WhatsApp session booking. Fictional example (CRP). No testimonials, no pricing and no outcome promises, following CRP rules.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/psicologia-01-desktop.png",
          mobile: "/assets/lps/psicologia-01-mobile.png",
        },
      },
      {
        title: "Bakery — Forno da Amora",
        description:
          "Landing page template for bakeries, with a showcase and WhatsApp ordering. Fictional example in Pagani, Palhoça. Custom cakes, showcase sweets and coffee.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/doceria-01-desktop.png",
          mobile: "/assets/lps/doceria-01-mobile.png",
        },
      },
      {
        title: "Buffet — Quilo do Cais",
        description:
          "Landing page template for buffets and lunchbox services, with a daily menu, lunchboxes and event quotes via WhatsApp. Fictional example downtown Palhoça.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/buffet-01-desktop.png",
          mobile: "/assets/lps/buffet-01-mobile.png",
        },
      },
      {
        title: "Restaurant — Brasa do Morro",
        description:
          "Landing page template for restaurants, with a menu and delivery ordering via WhatsApp. Fictional example in Pedra Branca, Palhoça. Grill, pasta and neighborhood delivery.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/restaurante-01-desktop.png",
          mobile: "/assets/lps/restaurante-01-mobile.png",
        },
      },
      {
        title: "Service Providers — Costa Elétrica",
        description:
          "Landing page template for service providers, with WhatsApp quotes and a demo banner. Fictional example: electrician in Palhoça.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS v4"],
        images: {
          desktop: "/assets/lps/prestadores-servico-01-desktop.png",
          mobile: "/assets/lps/prestadores-servico-01-mobile.png",
        },
      },
    ],
    challenges: [
      {
        title: "Weather API",
        description: "Simple site that consumes a weather forecast API.",
        stack: ["JavaScript", "REST API", "Express 5", "CORS", "Vite", "Vercel"],
        repo: "https://github.com/codariadev/desafio-st1",
      },
    ],
    solutions: [
      {
        title: "Codaria SaaS",
        tagline: "Management system for barbershops and salons",
        description:
          "Scheduling, clients, finance, POS with inventory, commissions, and branches in one system — no spreadsheets, no notebooks. Plans from R$ 200/month.",
        href: "/codaria-saas",
        stack: ["Online scheduling", "Finance and POS", "Branches", "Receptionist mode"],
      },
      {
        title: "CodariaTickets",
        tagline: "Online ticket sales with QR codes",
        description:
          "Your production company sells tickets with Pix and card, the money lands directly in its account, and the door validates QR codes by phone while checking ID. Hired per event.",
        href: "/codaria-tickets",
        stack: ["Pix and card", "Unique QR codes", "Door scanner", "Sales reports"],
      },
    ],
    skillGroups: [
      {
        title: "Frontend",
        text: "Responsive interfaces, reusable components, performance, and technical SEO.",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Angular", "Vue", "HTML", "CSS", "JavaScript"],
      },
      {
        title: "Backend and data",
        text: "APIs, authentication and sessions, relational databases, and multi-tenant SaaS architecture.",
        items: ["Node.js", "PostgreSQL", "Neon", "Drizzle ORM", "Firebase", "Python", "Authentication and sessions", "Multi-tenant / SaaS"],
      },
      {
        title: "Payments and integrations",
        text: "Online billing, Pix, subscriptions, and QR-code scanning with the phone camera.",
        items: ["Mercado Pago (Orders API)", "Pix", "Recurring subscriptions", "Webhooks", "QR codes", "Camera scanner"],
      },
      {
        title: "SEO and delivery",
        text: "Fast pages that Google can find, continuous deployment, and organized versioning.",
        items: ["Technical SEO", "Metadata and Open Graph", "JSON-LD", "Sitemap and robots", "Vercel", "Git", "GitHub"],
      },
      {
        title: "Mobile",
        text: "Cross-platform apps with a single codebase.",
        items: ["React Native", "Expo"],
      },
    ],
    ui: {
      nav: [
        ["About", "#sobre"],
        ["Education", "#formacao"],
        ["Skills", "#habilidades"],
        ["Solutions", "#solucoes"],
        ["Projects", "#projetos"],
        ["Templates", "#templates"],
        ["Challenges", "#desafios"],
      ],
      available: "Available for new projects",
      talkToMe: "Talk to me",
      seeProjects: "See projects",
      aboutTitle: "About me",
      educationTitle: "Education",
      educationNote: "Courses, trainings, and academic degrees.",
      graduation: "Degree",
      coursesTitle: "Courses and certificates",
      skillsTitle: "Skills",
      solutionsTitle: "Solutions you can hire",
      solutionsNote: "Ready-made products hired directly from me: I set them up, follow along, and provide support. See each presentation page.",
      seeSolution: "See the solution",
      projectsTitle: "Projects",
      templatesTitle: "Landing Page Templates",
      templatesNote: "Ready-made landing pages by sector, following the Luisa Reis landing page standard. The examples are fictional; content and photos are swapped for each client.",
      challengesTitle: "Challenges",
      challengesNote: "Practical exercises to train and test new ideas.",
      contactTitle: "Let's build something together?",
      contactText: "Tell me about your project and I'll reply as soon as possible.",
      whatsappCta: "Message on WhatsApp",
      whatsappMessage: "Hi Lucas! I saw your portfolio and would like to chat.",
      footer: "All rights reserved.",
      skip: "Skip to content",
      filters: ["All", "Web", "APIs"],
      finished: "Finished",
      inProgress: "In progress",
      seeDemo: "View demo",
      seeCode: "View code",
      seeCertificate: "View certificate",
      ongoing: "In progress",
      completed: "Completed",
      facts: [
        { value: `+${new Date().getFullYear() - 2022}`, label: "years of programming experience" },
        { value: "", label: "published projects" }, // filled from projects.length
        { value: "3", label: "frontend frameworks used daily" },
      ],
    },
  },
};

export type Project = {
  title: string;
  description: string;
  category: "Web" | "APIs";
  stack: string[];
  demo?: string;
  repo?: string;
  status?: boolean;
  version?: string;
  image?: string;
  images?: { desktop: string; mobile: string };
};

export type Template = {
  title: string;
  description: string;
  stack: string[];
  images: { desktop: string; mobile: string };
};

export type StudyItem = {
  title: string;
  institution: string;
  pInit: string;
  pEnd: string;
  status: "andamento" | "concluido";
  progress?: number;
  link?: string;
  description?: string;
};

// "Projetos publicados" acompanha a lista. Itens em andamento continuam
// no portfólio, então seguem na contagem — o mesmo critério de projects.length.
const publishedProjectLabels = new Set(["projetos publicados", "published projects"]);

for (const lang of ["pt", "en"] as const) {
  const fact = content[lang].ui.facts.find((item) => publishedProjectLabels.has(item.label));
  if (fact) fact.value = String(content[lang].projects.filter((project) => project.status).length);
}

export function getContent(lang: Language) {
  return content[lang];
}
