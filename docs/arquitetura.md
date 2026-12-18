# Arquitetura do site — Marcelo Santos

Documentação para quem desenvolve ou mantém o site. **Este arquivo não aparece no site** — ele vive só no repositório, para o Marcelo, para outro desenvolvedor ou para uma IA que for mexer no código. As regras obrigatórias para IA estão no `AGENTS.md`, na raiz do projeto.

## Stack

| Camada | Tecnologia | Por quê |
|---|---|---|
| Framework | **Astro 5** | Site de conteúdo: gera HTML estático por página, zero JavaScript por padrão, só hidrata o que é interativo (a anatomia). |
| Linguagem | **TypeScript** (strict) | Tipagem no conteúdo e nos componentes; erro aparece no build, não no ar. |
| Estilo | **CSS puro com design tokens** (`src/styles/global.css`) | Decisão consciente: a identidade já estava pronta e é enxuta; Tailwind adicionaria dependência e ruído sem ganho aqui. As cores são variáveis CSS — ver `docs/identidade-visual.md`. |
| Conteúdo do blog | **Markdown** em `src/content/blog/` (content collection) | Artigo é arquivo de texto versionado no Git. Sem banco de dados, sem servidor, sem painel para manter. |
| Conteúdo das páginas | `src/data/content.ts` (PT e EN) | Todo o texto da home nos dois idiomas num lugar só. |
| SEO | `@astrojs/sitemap` + meta/OG no layout | Sitemap automático, canonical e hreflang PT/EN. |
| RSS | `@astrojs/rss` em `src/pages/rss.xml.ts` | Feed do blog gerado no build. |
| Hospedagem | GitHub Pages (`pmarcelojr.github.io`) | Build estático publicado na raiz do repositório do site. |

Não há back-end neste projeto, de propósito: o site é a vitrine. Os cases .NET e Python vivem em repositórios próprios e são a prova técnica.

## Onde fica cada coisa

```
src/
  pages/
    index.astro          → home em português (rota /)
    en/index.astro       → home em inglês (rota /en/)
    blog/index.astro     → lista de artigos (rota /blog/)
    blog/[slug].astro    → página de cada artigo (rota /blog/<slug>/)
    rss.xml.ts           → feed RSS (/rss.xml)
  components/
    Home.astro           → a home inteira, parametrizada por idioma
  layouts/
    Base.astro           → <head>, header, navegação, seletor PT|EN, rodapé editorial
  data/
    content.ts           → TODO o texto da home, em PT e EN
  content/
    blog/*.md            → artigos do blog (um arquivo por artigo)
  content.config.ts      → schema do frontmatter do blog (valida no build)
  styles/
    global.css           → design tokens (paleta) + estilos
public/
  assets/                → foto, logo, imagem de compartilhamento, PDFs PT/EN
docs/                    → esta documentação (não vai para o site)
AGENTS.md                → regras para IA/desenvolvedor (não vai para o site)
```

## Idiomas (i18n por rota)

Português é o idioma primário e fica na raiz (`/`). Inglês fica em `/en/`. O seletor PT | EN no topo apenas navega entre as rotas — não há dicionário traduzindo no navegador como na versão antiga. Isso faz o Google indexar os dois idiomas de verdade.

**Regra:** toda alteração de conteúdo entra nos dois idiomas, em `src/data/content.ts`. Artigo de blog tem campo `lang` no frontmatter; a lista `/blog/` mostra os artigos em português.

## Blog: onde fica, como editar, datas

Cada artigo é **um arquivo Markdown** em `src/content/blog/`. O nome do arquivo vira o endereço: `meu-artigo.md` → `/blog/meu-artigo/`.

Todo artigo começa com um cabeçalho (frontmatter) entre `---`:

```yaml
---
title: "Título do artigo"
description: "Resumo de uma ou duas frases, usado na lista, no Google e no RSS."
pubDate: 2026-12-18          # data de criação/publicação (obrigatória)
updatedDate: 2026-12-20      # data da última atualização (opcional)
tags: ["backend", "AWS"]
lang: pt                     # pt ou en
draft: true                  # true = rascunho, não aparece no site
---
```

- **Datas:** `pubDate` é a data de criação e ordena a lista do blog (mais novo primeiro). Quando um artigo publicado for revisado de forma relevante, preencha/atualize `updatedDate` — a página mostra "atualizado em …".
- **Rascunho:** com `draft: true`, o artigo não entra na lista, não ganha página e não vai para o RSS. É assim que o primeiro artigo está hoje, aguardando revisão do Marcelo. Para publicar, troque para `draft: false` (ou remova a linha) e faça o deploy.
- **Editar:** abra o arquivo `.md` e escreva em Markdown normal (`##` para subtítulo, `**negrito**`, links `[texto](url)`). Não precisa mexer em código.
- **Histórico:** como tudo está no Git, cada edição fica versionada. Nada se perde.
- Se nenhum artigo estiver publicado, `/blog/` mostra um estado vazio elegante ("primeiro artigo a caminho"), nunca uma página quebrada.

Se um dia o Marcelo quiser uma tela visual de edição, dá para plugar um editor baseado em Git (ex.: Decap CMS) salvando nos mesmos arquivos — sem servidor e sem mudar a estrutura.

## Como rodar e publicar

```bash
npm install      # instala dependências (só na primeira vez / quando mudarem)
npm run dev      # ambiente local com recarregamento automático
npm run build    # gera o site final em dist/
npm run preview  # serve o dist/ localmente para conferir antes de publicar
```

O `build` valida o frontmatter dos artigos e o TypeScript; se algo estiver errado, ele falha antes de ir ao ar.

**Publicação (plano):** o repositório `pmarcelojr.github.io` guarda o código-fonte e serve o build na raiz. Como a integração atual não tem permissão para criar workflows do GitHub Actions, o deploy é feito gerando o `dist/` localmente e publicando o resultado — sem depender de Actions. Quando houver domínio próprio, basta apontar o DNS e atualizar o campo `site` em `astro.config.mjs`.
