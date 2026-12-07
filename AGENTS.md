# Center Bikes e Elétricas

Site vitrine de scooters e bicicletas elétricas da loja Center Bikes e Elétricas. Sem backend nem banco de dados: o catálogo é estático, definido no código.

## Stack

- Next.js (App Router, em `src/app`), React, TypeScript e ESLint
- Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run lint:fix`, `npm run format`, `npm run format:check`
- Formatação com Prettier (config padrão em `.prettierrc.json`); o ESLint usa `eslint-config-prettier` para não brigar com ele. Rode `npm run format` e `npm run lint` antes de commitar.
- A versão do Next.js usada aqui tem mudanças em relação às anteriores. Consulte `node_modules/next/dist/docs/` antes de escrever código.

## Produtos

- O catálogo fica em `src/app/products.ts`, junto com os tipos dos produtos. É a única fonte de dados do site.
- As fotos dos produtos ficam em `public/imagens-produtos/`.
- Só aparecem na vitrine os produtos com `showInCatalog: true`.
- Para adicionar um produto: inclua uma entrada em `products.ts`, coloque as fotos em `public/imagens-produtos/` e defina `showInCatalog: true`.

## Convenções

- O conteúdo do site e os textos ficam em português do Brasil.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
