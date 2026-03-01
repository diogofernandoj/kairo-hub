# Kairo Hub — Contexto do Projeto

## Identidade
- **Nome**: Kairo Hub (antigo: SCATTO)
- **Posicionamento**: Software sob demanda + automações para empresas que faturam R$100k+/mês
- **Tom**: Direto, peer-to-peer com executivos, orientado a ROI, sem fluff
- **Público**: Empresas B2B de alto faturamento com gargalos operacionais

## Stack
- Next.js 15 + React 19 + TypeScript
- Tailwind CSS v4 (via @import "tailwindcss")
- Framer Motion (animações)
- pnpm como package manager

## Design System
- Paleta: fundo `#080808`, accent **azul** (`blue-400`/`blue-500`/`blue-600`), indigo/violet como secundário
- Container: `.container-kairo` (max-w 1400px — ajustado pelo usuário via linter)
- CSS vars: `--kairo-*` (ex: `--kairo-blue`, `--kairo-blue-light`, `--kairo-black`)
- Usar `bg-linear-to-*` (Tailwind v4) em vez de `bg-gradient-to-*`
- Usar `shrink-0` em vez de `flex-shrink-0` (Tailwind v4)
- Arquivo: `app/globals.css`

## Estrutura de Componentes (page.tsx)
ProgressBar → Header → Hero → Cases → Solutions → Process → Differentials → FAQ → CTA → Footer

## Contatos/Referências
- WhatsApp: 5516997459170
- Email: contato@kairohub.com.br
- Instagram: @kairohub

## Logo
- Ícone SVG custom de hub (3 nós conectados a ponto central — `KairoIcon`)
- Definido em Header.tsx e Footer.tsx como componente local

## Notas
- `Stats.tsx` existe mas NÃO está sendo usado na page.tsx
- Botões CTA primários usam texto branco sobre azul
- FAQs falam para gestores/donos de empresas que já têm tração (5 perguntas)
- CTA principal direciona para WhatsApp (wa.me/5516997459170)
- Hero sem parallax/scroll effects — seção estática com animations de entrada apenas
- Botões do Hero empilhados (flex-col) com max-w-xs para evitar quebra de linha
