# The Grand Voyage

Site em português que apresenta a tripulação dos Chapéus de Palha por ordem de chegada, com cenas dedicadas aos personagens e aos navios Going Merry e Thousand Sunny.

## Desenvolvimento local

Use Node.js 24 e pnpm 12.3.4, as versões usadas pelo GitHub Actions. Na raiz do projeto, execute:

```sh
npm install --global pnpm@12.3.4
pnpm install --frozen-lockfile
pnpm dev
```

Abra a URL exibida pelo servidor de desenvolvimento. A página inicial está em [`app/page.tsx`](app/page.tsx), a navegação da tripulação fica em [`components/hero.tsx`](components/hero.tsx) e as imagens ficam em [`public/images/`](public/images/).

## Verificar a exportação estática

Execute `pnpm build` para gerar os arquivos estáticos em `out/`. Para reproduzir a configuração de caminho do GitHub Pages em Bash, use:

```sh
NEXT_PUBLIC_BASE_PATH=/one-piece-the-grand-voyage pnpm build
```

Defina `NEXT_PUBLIC_BASE_PATH` antes da compilação. [`next.config.mjs`](next.config.mjs) usa esse valor como prefixo, e componentes como [`ship-scene.tsx`](components/ship-scene.tsx) usam o mesmo prefixo nas URLs das imagens. Se uma imagem funcionar na raiz e falhar no Pages, confira se a URL gerada começa com `/one-piece-the-grand-voyage/images/` e se o arquivo existe em `public/images/`.

## Publicação

O [workflow do GitHub Pages](.github/workflows/pages.yml) roda em pushes para `main` ou por acionamento manual. Ele compila com o prefixo do repositório, envia `out/` como artefato e publica o resultado no GitHub Pages.
