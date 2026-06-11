# 🎡 Sorteador / Roleta

Adicione os nomes ou opções, gire a roleta e deixe a sorte decidir. Perfeito pra rifas, brincadeiras e aquela decisão difícil — tudo no navegador, sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)

## O que faz

- **Roleta colorida** desenhada em SVG, com uma fatia pra cada opção
- **Gira com animação** e para num vencedor sorteado de verdade
- **Adicione e remova** opções à vontade
- **Anúncio do vencedor** numa telinha de comemoração
- **Salva** suas opções no navegador
- 100% **responsivo** e **offline**

## Como funciona por dentro

A roleta é **SVG puro** — cada fatia é um arco calculado por trigonometria. Ao girar, o app sorteia o índice vencedor e calcula a rotação final (várias voltas + o ajuste pra parar o vencedor sob o ponteiro), animada por CSS. Sem libs de gráfico nem de sorteio.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Sem banco e sem API — as opções ficam no `localStorage`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).
