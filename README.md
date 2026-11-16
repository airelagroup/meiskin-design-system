# Design System Meiskin

Tokens, fontes e regras visuais da Meiskin, extraídos das LPs Celléris e do tema Shopify da loja. Não depende de framework: é CSS puro com variáveis `--ms-*`. Serve para o overlay das lives, o painel, LPs, tema e e-mails.

Abra `index.html` no navegador (direto do disco, sem build) para ver tudo funcionando.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `DESIGN.md` | As regras: personalidade, papéis de cor, escala de tipos, espaço, raios, sombras, movimento, componentes, o que fazer e o que evitar. Formato impeccable (tokens no frontmatter, explicação no texto). |
| `tokens.css` | Todas as variáveis CSS em `:root`: paleta, papéis semânticos (claro e `on-dark`), tipografia, espaço, raios, sombras, movimento e escala de transmissão. Inclui a classe `.ms-on-dark`. |
| `fonts.css` | `@font-face` de Instrument Sans (400, 400 itálico, 500, 600) e Playfair Display (400, 400 itálico), apontando para `fonts/`. |
| `fonts/` | 12 arquivos woff2 (latin + latin-ext) e `OFL.txt` (licença SIL Open Font License 1.1). Origem: `@fontsource/instrument-sans` e `@fontsource/playfair-display` 5.3.0. |
| `assets/logo-meiskin-black.svg`, `assets/logo-meiskin-white.svg` | Logo da marca (cópia do arquivo servido pelo site). |
| `assets/specimen/` | Fotos do site usadas só na página de referência. O app usa as imagens que vêm da Shopify. |
| `index.html` | Página de referência: paleta, papéis, tipos, espaço, raios, sombras, movimento, componentes-base, letreiro e aviso de compra (claro e escuro). |
| `.impeccable/design.json` | Extensões do DESIGN.md para o painel do impeccable (sombras, movimento, trechos de componentes). |

## Regras rápidas

- Use papéis (`--ms-color-ink`, `--ms-color-surface`, `--ms-color-accent`...), não hex nem `--ms-palette-*`, dentro de componentes.
- Em fundo escuro ou no overlay sobre vídeo, ponha `class="ms-on-dark"` no contêiner: os papéis trocam sozinhos.
- Sempre carregue `fonts.css` antes de `tokens.css`.
- Detalhes e justificativas: `DESIGN.md`.

## Como usar

### a) App Vite + React (overlay e painel)

O `vite.config.ts` do projeto já tem o atalho `@ds` apontando para esta pasta. No CSS global (antes de qualquer outra regra):

```css
/* src/styles/global.css */
@import '@ds/fonts.css';
@import '@ds/tokens.css';
```

Ou no ponto de entrada:

```ts
// src/main.tsx
import '@ds/fonts.css'
import '@ds/tokens.css'
import './styles/global.css'
```

O Vite resolve os `url("./fonts/...")` do `fonts.css` e copia os woff2 para o build. Nos componentes, só variáveis:

```css
.purchase {
  background: var(--ms-color-surface);
  color: var(--ms-color-ink);
  border-radius: var(--ms-radius-md);
  font: var(--ms-font-weight-regular) var(--ms-text-lg) / 1.15 var(--ms-font-sans);
  animation: purchase-in var(--ms-duration-3) var(--ms-ease-out) both;
}
.purchase em { font-family: var(--ms-font-serif); font-style: italic; }
```

**No overlay do OBS (1080x1920):**

```css
html {
  font-size: var(--ms-broadcast-root-size); /* 275%: 1rem fica do tamanho do site no celular de quem assiste */
  background: transparent;
}
body, #root { background: transparent; }
```

- Espere `document.fonts.ready` antes de mostrar o primeiro aviso, para a fonte de fallback nunca ir ao ar.
- Anime só `transform` e `opacity`. Nada de `backdrop-filter` nem `filter: blur` (o vídeo do OBS fica por baixo da página e o desfoque não o enxerga).
- Para a versão escura, `<div class="ms-on-dark">` em volta do aviso ou do letreiro.
- O Chromium do OBS costuma ser mais antigo que o navegador: os tokens evitam recursos novos (sem `color-mix`, sem cores relativas). Faça o mesmo no código do overlay e teste dentro do OBS.
- Letreiro: duração da animação = largura de um grupo de itens / `--ms-marquee-px-per-second` (90) na escala do site. Com a raiz a 275%, multiplique a velocidade pela mesma escala (cerca de 250px/s no canvas) para manter a sensação do site.

### b) Página HTML simples (LP estática, e-mail de teste, protótipo)

Copie a pasta inteira (ou só `fonts.css`, `tokens.css` e `fonts/`) e ligue no `<head>`:

```html
<link rel="stylesheet" href="design-system/fonts.css">
<link rel="stylesheet" href="design-system/tokens.css">
<style>
  body {
    margin: 0;
    background: var(--ms-color-surface);
    color: var(--ms-color-ink);
    font: var(--ms-text-base) / var(--ms-leading-body) var(--ms-font-sans);
  }
</style>
```

Os caminhos das fontes são relativos ao `fonts.css`, então mantenha `fonts/` ao lado dele. O `index.html` desta pasta é um exemplo completo, sem build e sem CDN.

E-mail: clientes de e-mail ignoram variáveis CSS e `@font-face` com frequência. Use o `tokens.css` como tabela de consulta e escreva os valores literais (hex, px) inline, com `Georgia, serif` e `Arial, sans-serif` como fallback.

### c) Tema Shopify

O tema já carrega Instrument Sans e Playfair Display pela própria Shopify (`settings_data.json`: `text_font` e `heading_font`), então não copie `fonts.css` nem os woff2.

1. Copie `tokens.css` para `assets/ms-tokens.css` do tema.
2. Carregue no `layout/theme.liquid`, dentro do `<head>`, depois do CSS do tema:

   ```liquid
   {{ 'ms-tokens.css' | asset_url | stylesheet_tag }}
   ```

3. Use as variáveis nos CSS próprios (`assets/ltco-theme.css`, seções `ltco-*`). O prefixo `--ms-` não colide com as variáveis do tema (`--text-color`, `--accent`, `--background`...).
4. As cores por seção continuam vindo dos esquemas de cor da Shopify. Os esquemas que correspondem a estes tokens: scheme-1 (porcelana), scheme-2 (branco), scheme-4 (cacau), scheme-5 (areia), scheme-6 (oliva), scheme-8 (terracota), o esquema personalizado de linho e scheme-7 (preto campanha).

Se algum dia o tema precisar das fontes locais (fora da Shopify), suba os woff2 para `assets/` e troque `url("./fonts/arquivo.woff2")` por `url("arquivo.woff2")` no `fonts.css` copiado: arquivos de `assets/` ficam na mesma pasta da CDN.

## Origem dos valores

Medido em 16/11/2026 em meiskin.com (`/pages/lp-anti-olheiras`, `/pages/lp-clareador`, `/pages/lp-serum-peptideo`, `/pages/lp-4-produtos`, `/collections/black-friday`, home) e conferido no tema (`app/config/settings_data.json`, `app/assets/theme.css`, `app/assets/ltco-theme.css`, `src/shared/editorial.css`, `app/sections/scrolling-content.liquid`, `app/templates/collection.black-friday.json`). Cada cor de `tokens.css` tem a origem anotada ao lado.
