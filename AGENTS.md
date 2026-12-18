# AGENTS.md — instruções para IA e desenvolvedores

Este arquivo é lido automaticamente por agentes de IA que forem mexer neste repositório. Ele define a stack, os padrões e as regras de conteúdo do site de **Marcelo Santos**. Se você é uma IA: siga estas regras sem exceção; se algo aqui conflitar com um pedido pontual, aponte o conflito antes de executar.

Documentação humana complementar: `docs/arquitetura.md` (estrutura, blog, deploy) e `docs/identidade-visual.md` (marca e paleta). Nada de `docs/` ou deste arquivo aparece no site publicado.

## Stack pré-definida (não trocar sem aprovação do Marcelo)

- **Astro 5 + TypeScript strict**, site 100% estático, sem back-end neste repo.
- **CSS puro com design tokens** em `src/styles/global.css`. Sem Tailwind, sem jQuery, sem framework de UI.
- Blog em **Markdown** (`src/content/blog/*.md`), content collection com schema em `src/content.config.ts`.
- Conteúdo da home em **`src/data/content.ts`**, PT e EN.
- i18n por rota: PT na raiz `/`, EN em `/en/`. Sem tradução via JavaScript no cliente.
- JavaScript no cliente só para interação pontual (ex.: anatomia). Zero JS é o padrão.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento local
npm run build     # build de produção em dist/ — precisa terminar verde
npm run preview   # conferir o build localmente
```

Toda alteração termina com `npm run build` verde. Se o build quebrar, corrija antes de considerar a tarefa pronta.

## Regras de conteúdo (inegociáveis)

1. **PT e EN sempre.** Toda alteração de texto entra nos dois idiomas em `src/data/content.ts`. Português é primário; inglês é secundário.
2. **Nada inventado.** Não inventar métricas, resultados, empresas, projetos, depoimentos ou disponibilidade. Só entra o que for verificável ou dito pelo Marcelo.
3. **Sanitização do empregador.** Pode citar que trabalha no banco/mercado financeiro e termos de mercado: **custódia de cheques** (estágio) e **fundos conta e ordem** (Júnior a Pleno). Proibido: nome de sistema, canal, área ou fluxo interno do Itaú, e qualquer número interno. Cases são simulados, com dados fictícios, e isso é dito explicitamente.
4. **Contato público só pelo LinkedIn.** Nunca publicar e-mail, WhatsApp/telefone ou sinal de busca de vagas no site.
5. **Posicionamento:** backend .NET e Python, APIs e AWS no centro. Glue/Firehose são apoio, nunca headline. Java fora. RabbitMQ, Kubernetes e Docker fora da stack (ele sabe pouco). MongoDB fica (decisão dele).
6. **Sem verde.** Paleta oficial em `docs/identidade-visual.md`; use as variáveis CSS, nunca hex solto novo.
7. **Logo:** versão 5 (S laranja dentro do M) é o símbolo oficial; versão 1 `<M/>` é assinatura de código. Nunca mesclar.
8. **Anatomia interativa** abre no primeiro item (Cliente), com a cor de destaque nele.

## Como adicionar um artigo do blog

1. Criar `src/content/blog/<slug>.md` com frontmatter completo: `title`, `description`, `pubDate`, `tags`, `lang`, `draft`.
2. Escrever na voz do Marcelo: português direto e humano, frases claras, sem corporativês e sem parecer texto de IA. Nada de "no cenário atual", "é importante ressaltar" ou listas genéricas.
3. Artigo novo nasce com `draft: true` e só vira `draft: false` com OK do Marcelo.
4. Ao revisar artigo publicado, atualizar `updatedDate`.
5. Rodar `npm run build` e conferir `/blog/` e a página do artigo.

## Como adicionar/atualizar um case

1. Case só entra como "código publicado" se o repositório público existir e o CI estiver verde. Antes disso: "em construção" ou "planejado".
2. Formato fixo: problema → decisão → prova, com link para o GitHub. Sem métrica inventada.
3. Atualizar PT e EN em `src/data/content.ts` e, se o case ganhar página própria, criar a rota seguindo o padrão do blog.

## Padrões de código

- Componentes em `src/components/`, layouts em `src/layouts/`, dados em `src/data/`. Não colocar texto de conteúdo solto dentro de componente.
- Assets públicos em `public/assets/` com nome descritivo em minúsculas e hífen.
- Acessibilidade: `alt` descritivo nas imagens (nos dois idiomas quando aplicável), `aria-pressed` em botões de seleção, navegação por teclado funcionando.
- Performance: imagem nova entra otimizada (WebP quando possível, tamanho próximo do uso real, `loading="lazy"` abaixo da dobra). O site antigo tinha ~797 KB num HTML único; não regredir.
- Não commitar `node_modules/` nem `dist/` como fonte — `dist/` é resultado de build.
