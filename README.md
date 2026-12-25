# Portfólio | Lucas Eduardo Alves — CodariaDev

Portfólio pessoal de **Lucas Eduardo Alves** (@codariadev), desenvolvedor full-stack em Palhoça/SC, publicado em [codariadev.vercel.app](https://codariadev.vercel.app).

O portfólio prova quem ele é; quem vende é a vitrine. Por isso a página apresenta trabalhos selecionados como caso (problema, construção, resultado) e faz a ponte comercial para as duas vitrines, sem preço, nível ou comparativo aqui:

- Vitrine de landing pages: https://codariadev-vitrine.vercel.app
- Vitrine de sistemas: https://codariadev-vitrine.vercel.app/sistemas

## O que tem na página

- Hero com a identidade CodariaDev (preto `#111111`, off-white `#F5F0E8`, lilás `#792D8E` e `#B565D8`, cantos retos) e posicionamento de dev full-stack em Palhoça/SC
- Trabalhos selecionados como caso: LP da Luisa Reis (e-book *Do Lead ao Cliente*) e os sistemas próprios codaria-saas, CodariaFood, CodariaTickets e cardápio digital, sem métricas inventadas
- Dois blocos grandes de ponte para as vitrines de landing pages e de sistemas, com chamada de personalização
- Sobre curto, stack e processo em poucas linhas
- CTA final de WhatsApp, e-mail `codariadev@protonmail.com` e links sociais
- Cards com altura padronizada, mobile-first e `prefers-reduced-motion` respeitado
- Vercel Analytics no layout raiz
- As rotas antigas `/codaria-saas` e `/codaria-tickets` redirecionam para a vitrine de sistemas, para não repetir o conteúdo comercial aqui

## Tecnologias

- Next.js 15 (App Router), React 19 e TypeScript
- CSS puro em `app/globals.css`, com as variáveis da identidade no topo
- Fontes Archivo e Inter via `next/font`
- `@vercel/analytics`
- Deploy na Vercel, no projeto existente do portfólio

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para produção: `npm run build` e `npm start`.

## Onde mexer

| O que alterar | Onde |
| --- | --- |
| Textos, casos e links da home | `app/HomeContent.tsx` |
| Cores e layout | `app/globals.css` |
| Título, descrição e metadados | `metadata` em `app/layout.tsx` |
| Foto de perfil | `public/assets/profile.jpg` |
| Número do WhatsApp | constante `whatsappUrl` em `app/HomeContent.tsx` |

## Contato

- WhatsApp e e-mail pelo CTA da página: `codariadev@protonmail.com`
- GitHub: [@codariadev](https://github.com/codariadev)
- Instagram e X: @codariadev
