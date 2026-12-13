---
name: Meiskin
description: Dermocosmético com peptídeo botulínico e tecnologia coreana. Cacau sobre porcelana, terracota uma vez por página, uma palavra em Playfair itálico por título.
colors:
  cocoa: "#321e1e"
  cocoa-deep: "#230f0f"
  porcelain: "#faf4f0"
  white: "#ffffff"
  linen: "#edddd0"
  sand: "#f1e4d3"
  terracotta: "#b34a2e"
  terracotta-deep: "#9c3f27"
  ember: "#d96340"
  olive: "#52572e"
  sale-green: "#049049"
  campaign-black: "#000000"
  chart-1: "#b34a2e"
  chart-2: "#2695ac"
  chart-3: "#784d96"
  chart-4: "#a27825"
  chart-5: "#8e2f63"
  chart-6: "#3f9b65"
  chart-7: "#3e529a"
  chart-8: "#78822b"
  status-positive: "#1f7a45"
  status-negative: "#b3261e"
  status-warning: "#8a5a00"
  status-info: "#2b5d8a"
  cocoa-70: "#6e5e5d"
  cocoa-10: "#e6dfdb"
  porcelain-70: "#beb4b1"
  porcelain-10: "#463333"
typography:
  statement:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 5.6vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.7rem, 2.0993rem + 2.5631vw, 5.175rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.7585rem + 2.0971vw, 4.275rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.575rem, 1.3019rem + 1.1651vw, 2.7rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.05em"
  editorial:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  editorial-em:
    fontFamily: "Playfair Display, Georgia, serif"
    fontWeight: 400
    letterSpacing: "-0.01em"
  price:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.05em"
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
  eyebrow:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.04em"
  tag:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
  marquee:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.05em"
  marquee-campaign:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 3.5vw, 3.15rem)"
    fontWeight: 400
    lineHeight: 1.2
  purchase-title:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.02em"
rounded:
  none: "0"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  button: "30px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
  gutter: "20px / 32px / 48px"
  section: "40px / 56px / 72px"
components:
  button-primary:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "14px 40px"
    height: "48px"
  button-primary-on-dark:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.button}"
    padding: "14px 40px"
    height: "48px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.button}"
    padding: "14px 40px"
    height: "48px"
  button-on-terracotta:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.terracotta}"
    rounded: "{rounded.button}"
    padding: "14px 40px"
    height: "48px"
  button-sm:
    rounded: "{rounded.button}"
    padding: "10px 20px"
    height: "36px"
  eyebrow:
    textColor: "{colors.cocoa}"
    typography: "{typography.eyebrow}"
  tag:
    backgroundColor: "rgba(50, 30, 30, 0.1)"
    textColor: "{colors.cocoa}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "6px"
  tag-sale:
    backgroundColor: "{colors.sale-green}"
    textColor: "{colors.white}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "6px"
  tag-campaign:
    backgroundColor: "{colors.campaign-black}"
    textColor: "{colors.white}"
    typography: "{typography.tag}"
    rounded: "{rounded.none}"
    padding: "6px"
  pill:
    backgroundColor: "rgba(50, 30, 30, 0.1)"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-promo:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.cocoa-deep}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-sale:
    backgroundColor: "{colors.sale-green}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  marquee:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.cocoa}"
    typography: "{typography.marquee}"
  marquee-campaign:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.porcelain}"
    typography: "{typography.marquee-campaign}"
  purchase-card:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.cocoa}"
    typography: "{typography.purchase-title}"
    rounded: "{rounded.md}"
    padding: "12px 20px 12px 12px"
    width: "352px"
  purchase-card-on-dark:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.porcelain}"
    typography: "{typography.purchase-title}"
    rounded: "{rounded.md}"
    padding: "12px 20px 12px 12px"
    width: "352px"
  coupon-pilula:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "0 27px 0 20px"
    height: "60px"
  coupon-pilula-small:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "0 20px 0 15px"
    height: "36px"
  headline-card:
    backgroundColor: "{colors.cocoa}"
    textColor: "{colors.porcelain}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
  live-badge:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.cocoa}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "19px"
---

# Design System: Meiskin

Os valores normativos estão no frontmatter acima e em `tokens.css` (prefixo `--ms-`). Este texto explica onde e por que usar cada um. Tudo foi medido no site (LP Eyelift `/pages/lp-anti-olheiras`, LP Glow `/pages/lp-clareador`, LP Rejuvenesce `/pages/lp-serum-peptideo`, LP Combo `/pages/lp-4-produtos`, coleção `/collections/black-friday` e home) e conferido no tema (`config/settings_data.json`, `assets/ltco-theme.css`, `assets/theme.css`, `src/shared/editorial.css`). Onde o site e o tema divergem, o site venceu.

## Overview

**Creative North Star: "Cacau sobre Porcelana"**

A Meiskin fala como uma revista de pele, não como uma farmácia. O fundo é porcelana, um branco aquecido que lembra pele clara bem cuidada; o texto é cacau, um marrom quase preto que nunca chega ao preto. Entre as faixas claras, a página alterna blocos inteiros de cacau, linho e, uma única vez, terracota. A profundidade vem dessa troca de cor de faixa inteira, não de cartões com sombra.

A tipografia tem duas vozes. Instrument Sans conduz: corpo, preço, botão, rótulo e o título editorial. Playfair Display entra para dar peso de revista: títulos de seção em romano com espaçamento apertado, e uma palavra em itálico dentro do título em sans ("Seu olhar mudou *aos poucos*."). Essa troca de família no meio da frase é a assinatura mais reconhecível da marca, e é por isso que ela é rara: uma palavra ou expressão por título, nunca a frase toda.

O resto é fio e curva. Fios de 1px na cor do texto marcam o rótulo editorial, os travessões de lista, a divisória do bloco de promessa e as linhas de contorno ao fundo de algumas seções; círculos concêntricos finos aparecem atrás da terracota. Botão sempre em pílula (30px), cartão com 16 a 20px, tag de produto com canto vivo. O movimento é lento e pousa devagar: tudo usa a mesma curva `cubic-bezier(.16, 1, .3, 1)`.

**Key Characteristics:**
- Porcelana como fundo, cacau como texto e botão; nunca preto puro fora da campanha de Black Friday.
- Faixas de cor inteira (porcelana, branco, cacau, linho, terracota) fazem o ritmo da página; sombra é exceção.
- Título editorial em Instrument Sans com uma palavra em Playfair Display itálico.
- Títulos de seção em Playfair romano 400 com espaçamento -0.05em.
- Fios de 1px e círculos finos como ornamento; nada de ícone decorativo solto.
- Botões em pílula, sem caixa alta, sem negrito, com um brilho inclinado que atravessa no hover.
- Uma curva de movimento para tudo: começa rápido, pousa devagar.

### Movimento

- **Curva:** `--ms-ease-out` `cubic-bezier(.16, 1, .3, 1)` em todas as entradas e revelações (é a curva das 10 seções `ltco-*` do tema). Saídas usam o espelho, `--ms-ease-in` `cubic-bezier(.7, 0, .84, 0)` (derivado, o site não tem saídas). Trocas de estado simples usam `--ms-ease-standard`; micro-hover com leve sobra usa `--ms-ease-spring`; o brilho do botão usa `--ms-ease-sweep` em 550ms.
- **Durações:** 200ms (hover, press), 400ms (estado, saída), 600ms (entrada de peça pequena), 800ms (revelação de bloco), 1100ms (título grande).
- **Revelação do site:** o bloco nasce visível; só depois de confirmar que o movimento é permitido ele é "armado" com `opacity: 0`, `translateY(.35em)` e `blur(8px)`, e entra ao cruzar a tela. No overlay o desfoque sai (OBS: só `transform` e `opacity`).
- **Letreiro:** linear, 90px/s na escala do site (`marquee-text` do tema: 300 x velocidade 0.3). A duração é a largura de um grupo dividida por `--ms-marquee-px-per-second`.
- **Movimento reduzido:** com `prefers-reduced-motion: reduce`, letreiro parado, entradas instantâneas.

## Colors

Paleta terrosa e quente em torno de dois polos (cacau e porcelana), com terracota e brasa como acentos e dois verdes/olivas de apoio. Nenhuma cor foi inventada: cada primitivo tem origem no tema, e os neutros derivados são misturas dessas cores, feitas do mesmo jeito que o tema calcula a borda (`color_mix` 10%).

### Primary
- **Cacau** (`cocoa`): texto de tudo, botão primário, fundo das seções escuras (scheme-4), anúncio e rodapé de confiança. 14.4:1 sobre porcelana, 15.7:1 sobre branco.

### Secondary
- **Terracota** (`terracotta`): fundo da seção de promessa ("Menos olheiras."), cartão do kit completo, texto do botão sobre terracota. Acento em fundo claro: 4.9:1 com porcelana.
- **Terracota queimada** (`terracotta-deep`): superfície e campo dentro da terracota (scheme-8 secundário).

### Tertiary
- **Brasa** (`ember`): preço promocional ("R$ 202,02 no pix"), anéis e pontos de destaque das imagens, número dos passos e acento da Black Friday. Sobre cacau vale como acento (4.3:1; 5.1:1 sobre cacau profundo). Sobre porcelana só em texto grande, a partir de 20px (3.3:1).
- **Oliva** (`olive`): fundo de seções da home (scheme-6), texto branco 7.6:1.

### Neutral
- **Porcelana** (`porcelain`): fundo padrão das LPs (scheme-1) e texto/botão sobre cacau.
- **Branco** (`white`): fundo de seções (scheme-2), cartões, texto do botão primário.
- **Linho** (`linen`): faixa do letreiro e seção de fórmula nas LPs (scheme personalizado). Cacau sobre linho 11.8:1.
- **Areia** (`sand`): fundo de seções da home (scheme-5).
- **Cacau profundo** (`cocoa-deep`): campo de formulário no escuro (scheme-4) e texto sobre a brasa. O tema também usa `#1f1211` como sombra da seção de linha de produtos; é quase o mesmo tom e não virou token.
- **Cacau 70** (`cocoa-70`, derivado): texto secundário. O site usa cacau a 60% (4.1:1, abaixo do AA em texto pequeno); o sistema sobe para 70% (5.6:1), a mesma opacidade do rótulo editorial.
- **Cacau 10** (`cocoa-10`, derivado e medido no site): borda e divisória sobre porcelana. Variantes medidas: `#ebe9e9` sobre branco, `#dacabe` sobre linho (ver `tokens.css`).
- **Porcelana 70** (`porcelain-70`, derivado): texto secundário sobre cacau, 7.7:1.
- **Porcelana 10** (`porcelain-10`, derivado e medido no site): borda sobre cacau.

### Funcional
- **Verde oferta** (`sale-green`): selo "% OFF" e "Mais vendido". Texto branco 4.1:1.
- **Preto campanha** (`campaign-black`): só Black Friday (letreiro da coleção, selo "BLACK FRIDAY"). Fora da campanha, o papel escuro é do cacau.

### Papéis

Componentes usam papéis (`--ms-color-*`), não primitivos. A classe `.ms-on-dark` (ou `[data-ms-theme="dark"]`) remapeia todos os papéis para os valores `--ms-on-dark-*`:

| Papel | Claro | Escuro / sobre vídeo |
|---|---|---|
| `surface` | porcelana | cacau |
| `surface-raised` | branco | porcelana 7% (só sobre cacau sólido) |
| `surface-alt` | linho | cacau profundo |
| `ink` / `ink-muted` | cacau / cacau 70 | porcelana / porcelana 70 |
| `accent` / `on-accent` | terracota / porcelana | brasa / cacau profundo |
| `border` | cacau 10 | porcelana 10 |
| `button` / `on-button` | cacau / branco | porcelana / cacau |
| `promo`, `sale` | brasa, verde oferta | iguais |

### Named Rules
**A Regra da Terracota Única.** Terracota como fundo de faixa inteira aparece uma vez por página (na LP Eyelift, 1 de 19 faixas). É o momento de impacto; repetir dilui.

**A Regra da Brasa no Escuro.** Sobre cacau, a terracota some (2.9:1). O acento passa para a brasa. Em fundo claro é o contrário: terracota acentua, brasa só no preço grande.

**A Regra Sem Cor Nova.** Precisa de um tom intermediário? Misture cacau com o fundo (10% para borda, 70% para texto secundário). Não existe cinza neutro nem cor fora desta lista.

## Typography

**Display Font:** Playfair Display 400 e 400 itálico (com Georgia, serif)
**Body Font:** Instrument Sans 400, 400 itálico, 500 e 600 (com system-ui, sans-serif)

**Character:** Uma sans contemporânea, aberta e levemente larga carrega o texto e a voz editorial; uma serifada de alto contraste dá o tom de revista nos títulos e, em itálico, sussurra a palavra que importa. As duas convivem na mesma linha sem disputar porque têm o mesmo peso (400).

### Hierarchy
- **Statement** (Playfair 400, `clamp(2.25rem, 5.6vw, 5.25rem)`, 1.08, -0.02em): frases curtas em linhas escalonadas na seção de promessa ("Menos olheiras. Menos bolsas. Menos linhas."). A palavra-chave ganha sublinhado de 0.045em na cor de acento.
- **Display / H1** (Playfair 400, fluido de 43 a 83px, 1.2, -0.05em): título do produto e topo de página.
- **Headline / H2** (Playfair 400, fluido de 36 a 68px, 1.2, -0.05em): título de seção ("O que muda no seu olhar").
- **Editorial** (Instrument Sans 400, `clamp(2rem, 4.2vw, 3.25rem)`, 1.1, -0.02em, `text-wrap: balance`): títulos com palavra em destaque. O `<em>` vira Playfair itálico 400, -0.01em.
- **Title / H4-H5** (Playfair 400, 25 a 43px e 20 a 29px): itens de benefício, passos, rótulo de kit ("2 frascos", 26px).
- **Preço** (Instrument Sans 400, 26px, -0.05em, brasa): preço no Pix; o complemento "no pix" desce para 20px.
- **Body** (Instrument Sans 400, 14px no desktop e 12px no mobile, conforme o tema): o tema usa entrelinha 1.2 para frases curtas; parágrafo com 3 linhas ou mais usa 1.5 e no máximo 65ch.
- **Label** (Instrument Sans 500, 12px): navegação, subheading, faixa de anúncio (11px).
- **Eyebrow** (Instrument Sans 400, 14px, +0.04em, 70% de opacidade): ver Components.
- **Tag** (Instrument Sans 600, 10px, caixa alta): selos de produto.

Os tamanhos fluidos são os `clamp` do tema (de 375 a 1920px de largura) multiplicados pelo `heading_font_size_factor` 0.9 da loja.

### Named Rules
**A Regra da Palavra em Itálico.** Em título editorial, só uma palavra ou expressão curta vai para Playfair itálico, e ela carrega o sentido da frase ("*aos poucos*", "*no olhar*", "*o seu kit*"). Nunca o título inteiro, nunca em negrito, nunca duas no mesmo título.

**A Regra das Duas Vozes.** Playfair nunca vira corpo de texto, botão, preço ou rótulo. Instrument Sans nunca vira título de seção. O título editorial é a única mistura permitida.

## Layout

O site é largo (container de 100% com respiro lateral de 20, 32 e 48px conforme a tela) e organizado em faixas horizontais de cor inteira. O espaço vertical entre seções é 40px no mobile, 56px a partir de 1000px e 72px a partir de 1400px (`--ms-section-space`). Dentro das seções, a composição favorece dois blocos assimétricos no desktop (título e texto de um lado, lista ou imagem do outro) que empilham com o texto no topo abaixo de 760px. Grupos internos usam a escala de 4px (`--ms-space-*`).

**Overlay (OBS):** o canvas tem 1080x1920 e é visto num celular de cerca de 390px de largura, ou seja, reduzido 2.77 vezes. Para que 1rem do sistema apareça na tela de quem assiste com o mesmo tamanho que tem no site, a raiz do overlay recebe `font-size: var(--ms-broadcast-root-size)` (275%). Como todos os tokens de tamanho são em rem, nada mais precisa mudar. O topo (avatar, contador) e o pé (comentários) da tela são cobertos pela interface do app: a distância do topo vem do painel.

### Named Rules
**A Regra do Fundo Transparente.** No overlay, `html`, `body` e a raiz são sempre transparentes, e o canvas também, a não ser numa tela com fundo da marca (escolha explícita, por tela). Cada peça traz o próprio fundo sólido.

## Elevation & Depth

O sistema é plano por padrão. A profundidade vem da troca de faixa de cor e de superfícies tonais (branco sobre porcelana, porcelana 7% sobre cacau). Sombras são tingidas de cacau, nunca pretas, e aparecem só em peças que flutuam.

### Shadow Vocabulary
- **shadow-xs** (`0 2px 4px rgb(50 30 30 / .05)`): controle ou linha que precisa se descolar de leve.
- **shadow-sm** (`0 4px 12px rgb(50 30 30 / .12)`): botão flutuante.
- **shadow-md** (`0 10px 30px rgb(50 30 30 / .12)`): cartão solto sobre porcelana (é o valor do tema, tingido com a cor do texto).
- **shadow-lg** (`0 28px 48px -28px rgb(50 30 30 / .9)`): o kit em destaque em cacau; sombra curta e funda, colada à base.
- **shadow-on-video** (`0 26px 50px -22px rgb(0 0 0 / .6), 0 0 0 1px rgb(255 255 255 / .18)`): aviso sobre o vídeo. O fio claro de 1px separa o cartão escuro de um vídeo escuro.

### Named Rules
**A Regra do Plano por Padrão.** Se a peça não flutua sobre outra coisa, ela não tem sombra. Para separar seções, troque a cor da faixa.

**A Regra Sem Vidro.** Nada de `backdrop-filter` no overlay: no OBS o vídeo é outra fonte, por baixo da página, e o desfoque não enxerga o vídeo. O resultado seria um cartão translúcido sobre vídeo cru, ilegível.

## Shapes

Tudo arredondado com curvas suaves, exceto a tag de produto, que tem canto vivo (herdada do tema e reconhecível no catálogo). Botão e campo usam 30px (`button_border_radius` e `input_border_radius`), o que, na altura de 48px, já vira pílula. Cartões usam 16px; o cartão de kit usa 20px com fita de canto superior de 12px; miniatura usa 8px; pílula e chip usam 999px; ícones vivem em círculo com fio de 1px.

O ornamento é linear e fino: o fio de 24x1px do rótulo editorial, o travessão de 8x1px das listas, a divisória de 1px a 35% de opacidade acima do texto da promessa, os círculos concêntricos de 1px a 28% atrás da terracota e as linhas de contorno a 12% de opacidade ao fundo de algumas seções.

### Named Rules
**A Regra do Fio.** Ornamento é fio de 1px em `currentColor`, com opacidade quando precisa recuar. Nunca borda grossa, nunca borda colorida de um lado só.

## Components

### Buttons
- **Shape:** pílula (30px), altura 48px, padding 14px 40px (36px de altura e 10px 20px na versão pequena, texto 11px).
- **Primary:** fundo cacau, texto branco, Instrument Sans 400 14px, sem caixa alta.
- **Sobre cacau:** fundo porcelana, texto cacau. **Sobre terracota:** fundo porcelana, texto terracota.
- **Secondary:** contorno de 1px na cor do texto, fundo transparente.
- **Hover:** uma faixa inclinada de luz (10 a 12% da cor do texto do botão) atravessa da esquerda para a direita em 550ms com `--ms-ease-sweep`. Ícone dentro do botão anda 4px para a direita.
- **Active:** desce 1px. **Disabled:** 45% de opacidade, sem brilho. **Focus:** contorno de 2px na cor do texto, afastado 3px.

### Rótulo editorial (eyebrow)
Instrument Sans 400 14px, +0.04em, a 70% de opacidade, precedido por um fio de 24x1px com 12px de vão. Centralizado, ganha um fio igual depois do texto. Fica acima de um título editorial, nunca sozinho, e no máximo um a cada três seções (o site usa dois por LP: "Prova visual" e "O começo"). O fio é desenhado em CSS: não é caractere de travessão.

### Título editorial
Instrument Sans 400 com uma palavra em Playfair itálico (ver Typography). `text-wrap: balance`, entrelinha 1.1 e 0.06em de folga embaixo para as descendentes do itálico (p, q, g).

### Tags e pílulas
- **Tag de produto:** canto vivo, padding 6px, Instrument Sans 600 10px em caixa alta. Variantes: cacau a 10% (categoria: "ANTI-OLHEIRAS", "BRINDE"), verde oferta com branco ("29% OFF"), preto campanha com branco ("BLACK FRIDAY", só na campanha), branco com cacau.
- **Pílula:** 999px, padding 4px 10px, 11px. Variantes: cacau a 10% ("Leve 2 e economize"), verde oferta ("Mais vendido"), brasa ("Frete grátis") e cacau em caixa alta +0.06em ("KIT + BRINDE"). Na pílula brasa o texto é cacau profundo (5.1:1); o site usa branco (3.6:1).

### Letreiro (marquee)
- **Versão LP:** faixa linho, Playfair 400 em minúsculas, -0.05em, cerca de 3vw (43px no desktop), 80px entre frases, sem separador. Frases curtas de benefício ("peptídeo botulínico®", "sem agulha").
- **Versão campanha (Black Friday):** faixa escura, Instrument Sans 400 em caixa alta, 3.5vw no desktop e 5vw no mobile, 100px entre itens, frase alternada com imagem (o logo da campanha, 180px de largura). No site a faixa é preto campanha; fora da campanha use cacau.
- **Versão overlay:** altura da faixa e espaço vertical vêm do painel (padrão 77px e 6px na tela de 1080×1920). As imagens ocupam a altura que sobra; as maiúsculas têm 1/1.2 dela; 40px entre itens para cada 55px de maiúscula.
- **Movimento:** linear, 90px/s, sem pausa e sem aceleração. Duas cópias do grupo e `translateX(-50%)`. O tema também tem separadores (círculo, quadrado, losango) do tamanho da altura das maiúsculas, em `currentColor`.

### Aviso de compra (overlay)
- **Estrutura:** miniatura do produto (56x70px, 4:5, 8px, fundo branco) à esquerda; à direita, "**Mariana** *comprou*" (primeiro nome em Instrument Sans 500, verbo em Playfair itálico, 20px) e o nome do produto embaixo (14px, texto secundário, até 2 linhas).
- **Superfície:** cartão de 16px, padding 12px 20px 12px 12px, até 352px de largura (na escala do celular). Claro: porcelana. Escuro: cacau via `.ms-on-dark`. Sobre vídeo, `shadow-on-video`.
- **Timer:** barra de 2px no pé, na cor de acento (terracota no claro, brasa no escuro), `scaleX` de 1 a 0 em tempo linear durante o tempo de tela do aviso.
- **Entrada:** 600ms, `--ms-ease-out`, de `translateY(-1rem) scale(.98)` e opacidade 0. **Saída:** 400ms, `--ms-ease-in`, sobe 0.5rem e some. Só `transform` e `opacity`.
- **Versão minimalista:** uma linha só, cerca de 40% da altura do cartão normal, para sobrar câmera. Miniatura quadrada de 32px (raio 12px, concêntrico ao cartão), "**Mariana** *comprou*" em 14px e o produto na mesma linha, em texto secundário depois de um ponto médio, cortado com reticências antes que o título quebre. Padding 4px 16px 4px 4px (só texto: 8px 16px). Mesmo raio de 16px, mesma superfície e sombra; sem barra de timer.
- **Opções:** foto e nome do produto podem ser desligados no painel; sem os dois, o aviso é só "**Mariana** *comprou*".
- **Conteúdo:** só o primeiro nome. Nada de sobrenome, cidade, valor ou número de pedido.

### Cupom (overlay)
- **Lugar:** posição livre, arrastada na prévia do painel, separada para cada tela. `x` é o centro e `y` o topo; a largura nunca passa de `2 × min(x, 1080 − x)`, para não sair da tela.
- **Conteúdo:** o rótulo "Cupom", o código em caixa alta e, no tamanho normal, a frase curta numa linha só, cortada com reticências. O que a equipe digitou na seção do cupom. O cupom de exemplo ("CUPOM10") existe só na prévia do painel e nunca vai ao ar.
- **Forma:** a pílula da marca (999px), porcelana com texto cacau, como o aviso de compra, com `shadow-on-video` e superfície sólida (nada de vidro, A Regra Sem Vidro). Lê-se como uma frase: "*Cupom*" em Playfair itálico, em terracota (4.9:1), e o código na mesma linha de base, como o "**Mariana** *comprou*" do aviso. O Cartão terracota e a Etiqueta de canto vivo saíram; antes deles saiu o cupom em forma de ingresso.
- **Dois tamanhos,** escolhidos em "Tamanho" na seção do cupom, um por tela:
  - **Normal:** a pílula de antes a 85% (tipo, espaços e altura). "*Cupom*" em 17px, o código em 22px e a frase embaixo, em cacau 70, 12px. Padding 0 27px 0 20px.
  - **Pequeno:** uma linha só, "*Cupom* CÓDIGO", sem a frase, com 60% da altura do normal (36px, a altura do botão pequeno). Código em 16px, "*Cupom*" em 12px. Padding 0 20px 0 15px.
- **Altura fixa por tamanho,** com ou sem frase, porque o painel calcula contornos e avisos de sobreposição com ela: normal 3.75rem (165px na tela de 1080x1920), pequeno 2.25rem (99px). O valor está em `overlay.css` (`--ov-coupon-h` em `.ov-coupon` e em `.ov-coupon[data-coupon-size='small']`) e em `couponHeightPx` (`src/overlay/placement.ts`); mude os dois juntos. Um teste compara os dois.
- **Código longo:** desce de tamanho com o comprimento (até 12 caracteres, de 13 a 16, de 17 a 20), nunca abaixo de 12px no celular, para que 20 caracteres de código caibam numa linha.
- **Largura:** a do conteúdo, de no mínimo 136px (normal) ou 99px (pequeno) até a largura máxima da posição.
- **Entrada e saída (só `transform` e `opacity`):** cresce do próprio centro, de `scale(.82)`, em 600ms com `--ms-ease-out`; o texto chega da esquerda (0.5rem) logo depois. Sai encolhendo para `scale(.9)` em 400ms, `--ms-ease-in`.
- **Destaque:** a cada 8s, a faixa de luz inclinada do botão (14% da cor do texto) atravessa a pílula em 1100ms com `--ms-ease-sweep`. Chama o olho de volta para o código sem nada piscar. Só `transform`.
- **Movimento reduzido:** sem entrada, sem saída animada e sem faixa de luz.

### Texto em destaque (overlay)
- **O que é:** um texto grande que a equipe escreve na seção "Texto em destaque" ("Em instantes", "Voltamos já"), até 40 caracteres, com a contagem regressiva embaixo quando há uma correndo. Posição livre por tela, como o cupom (`x` centro, `y` topo).
- **Tipografia:** o título editorial da marca. Instrument Sans 400, -0.02em, entrelinha 1.1, centralizado, `text-wrap: balance`; a última palavra vai para Playfair itálico 400, -0.01em ("Em *instantes*", "Voltamos *já*"). É A Regra da Palavra em Itálico aplicada sozinha: em português a última palavra costuma ser a que carrega a frase. Com uma palavra só, nada vai para o itálico (nunca o título inteiro).
- **Tamanho:** 48px no celular (3rem) até 16 caracteres, 36px até 26 e 28px até 40, para caber em duas linhas. Mais que duas linhas (numa posição muito perto da borda) é cortado.
- **Cor:** porcelana sobre cacau (os papéis de `.ms-on-dark`). Sobre a câmera traz o próprio cartão cacau (raio de 16px, padding 16px 24px, `shadow-on-video`), com 24px de folga de cada lado da tela; sobre o fundo da marca fica direto no campo, com o mesmo padding, para quebrar as linhas do mesmo jeito.
- **Contagem regressiva:** com `onAir.countdown.endsAt` no futuro, o tempo que falta aparece embaixo, em `m:ss`, contado pelo relógio do servidor (o do OBS pode estar adiantado ou atrasado). Instrument Sans 500, 26px, algarismos de largura fixa, em brasa (A Regra da Brasa no Escuro, 4.3:1), entre dois fios de 24x1px em porcelana a 55% (o fio do rótulo editorial). A cada segundo, o algarismo que muda cai 0.35em até o lugar em 400ms. Ao chegar a 0 (ou se a equipe parar), o tempo some em 400ms e o texto fica.
- **Altura fixa:** 11.5rem (506px na tela de 1080x1920): duas linhas no maior tamanho e a contagem. O conteúdo fica no topo e o cartão abraça o conteúdo; a altura entra no contorno do arrasto e no aviso de sobreposição. O valor está em `overlay.css` (`--ov-headline-h`) e em `HEADLINE_HEIGHT_PX` (`src/overlay/placement.ts`); mude os dois juntos. Um teste compara os dois.
- **Movimento contínuo (pedido do usuário):** enquanto está na tela, uma onda de luz estreita passa pelas letras, da primeira à última: cada letra vai a 50% de opacidade e volta, 100ms depois da anterior, uma onda a cada 4.4s (`4 x --ms-duration-5`). Só `opacity`, letra a letra em `span` inline, para não perder o kerning.
- **Entrada e saída:** sobe 1rem e aparece em 1100ms com `--ms-ease-out` (revelação de título grande); a onda começa depois. Sai subindo 0.5rem e some em 400ms, `--ms-ease-in`. A contagem entra subindo 0.5rem em 600ms.
- **Camadas:** fica abaixo de todas as outras peças (z-index 1, a primeira no canvas), então cupom, selo, aviso e letreiro passam por cima dele.
- **Movimento reduzido:** sem onda, sem entrada, sem queda dos algarismos; os anéis do fundo ficam parados.

### Resultados (overlay)
- **O que é:** as fotos de antes e depois do produto que a equipe pôs no ar em "Vale na hora", na seção "Resultados". A biblioteca é única (cada foto tem um produto da loja); cada tela decide se mostra a peça, onde e com que largura (300 a 1080px, padrão 900px). `x` é o centro e `y` o topo; a largura nunca passa de `2 × min(x, 1080 − x)`. Produto sem fotos, ou nada no ar: a peça não desenha nada.
- **Quadro:** a moldura da marca, sem legenda e sem texto. Porcelana com raio de 16px, padding `--ms-space-2` (o passe-partout) e `shadow-on-video`, superfície sólida (A Regra Sem Vidro). Dentro, um poço linho (`--ms-color-surface-alt`) com raio concêntrico (16px menos o padding) que segura a foto inteira (`object-fit: contain`): a proporção de cada foto é respeitada, e o que sobra é linho, nunca corte. Sem terracota como superfície.
- **Proporção fixa 4:5,** porque o painel desenha o contorno do arrasto e avisa de sobreposição com ela: altura = largura × 1,25 (`aspect-ratio: 4 / 5` em `.ov-results`, em `overlay.css`, e `resultsHeightPx` em `src/overlay/placement.ts`; mude os dois juntos). Um teste compara os dois.
- **Troca de fotos:** uma por vez, na ordem da biblioteca, a cada "Tempo de cada foto" (3 a 30s, padrão 6s), contado pelo relógio do servidor a partir do momento em que o produto entra no ar. As fotos se cruzam (a que sai e a que entra, ao mesmo tempo) em 800ms com `--ms-ease-standard`. Só `opacity`.
- **Cronômetro:** com duas fotos ou mais, a barra de 2px no pé do passe-partout (a do aviso de compra), em terracota, `scaleX` de 1 a 0 em tempo linear durante o tempo da foto. Mostra quando a próxima chega, sem número.
- **Entrada e saída (só `transform` e `opacity`):** sobe `--ms-space-2` de `scale(.98)` e aparece em 600ms, `--ms-ease-out` (a do aviso); sai subindo `--ms-space-2` e some em 400ms, `--ms-ease-in`. Trocar de produto no ar não repete a entrada: as fotos se cruzam.
- **Movimento reduzido:** a troca é um corte, sem entrada, sem saída animada e sem barra.
- **Conteúdo:** só fotos que a cliente autorizou, avisado na seção. As imagens são da equipe (até 8 MB cada); nenhuma foto de exemplo vai ao ar.

### Tela com fundo da marca
- **O que é:** uma tela com fundo "Cor da marca" cobre a câmera inteira com o campo cacau (`--ms-color-surface-inverse`), sólido, sem gradiente. É a tela "Em instantes": o texto em destaque no campo, a contagem embaixo, e as peças que estiverem ligadas (cupom, selo, letreiro) com as próprias superfícies por cima.
- **Detalhe da marca:** atrás do texto em destaque, três círculos concêntricos de 1px (o ornamento que o site põe atrás da terracota), em porcelana a 20%, de 26rem de diâmetro, centrados na linha do texto. Cada um se abre de `scale(.45)` a `scale(1.3)` e some, em 13.2s lineares, um a cada 4.4s: uma onda lenta que nunca para. Só `transform` e `opacity`. Os círculos passam por baixo das outras peças. Com movimento reduzido, ficam parados em três tamanhos.
- **Sem o texto em destaque,** o campo fica liso.

### Selo AO VIVO (overlay)
- **Estrutura:** pílula com uma bolinha e "AO VIVO" (Instrument Sans 600, 11px, caixa alta, +0.06em), com 0.6em entre as duas.
- **Superfície:** porcelana com texto cacau, como o aviso de compra; bolinha terracota (o acento no claro), raio de 999px, padding 0 12px, `shadow-on-video`. Altura de 52px na tela de 1080x1920 (19px no celular), de `BADGE_HEIGHT_PX`.
- **Lugar:** à esquerda, dentro das laterais, na distância do topo que vem do painel. O padrão, 244px, fica logo abaixo do topo coberto pelo Instagram e acima do letreiro (300px). O selo do próprio app fica dentro da área coberta; o nosso, fora dela.
- **Bolinha:** pulsa devagar, um ciclo de 2200ms (`2 x --ms-duration-5`) com `--ms-ease-standard`: vai a 30% de opacidade e 70% do tamanho e volta. Só `opacity` e `transform`.
- **Entrada:** 600ms, `--ms-ease-out`, desce 0.5rem até o lugar e aparece.
- **Movimento reduzido:** bolinha parada e cheia. Use `animation: none`, não uma duração curta: a regra de 0.01ms do painel faria a bolinha piscar a cada quadro na prévia.

### Moldura da convidada (overlay)
- **O que é:** a tela dividida da cena "Convidada" do OBS. É uma fonte de navegador à parte (`/overlay/convidada`), por cima do overlay principal e das duas câmeras. Desenha só a linha do meio e o @; não pinta fundo, porque as câmeras são fontes do OBS por baixo.
- **Linha:** de ponta a ponta, centrada em `splitPx` (padrão 960, de 600 a 1320). Porcelana, espessura de `--ms-space-1 / 2` (5.5px na tela de 1080x1920, 2px no celular, o mesmo fio do cronômetro do aviso), com um contorno cacau-profundo a 40% de 1/22rem. Sozinha, a porcelana some numa parede clara; com o contorno, lê-se sobre parede clara e sobre quarto escuro. Sem terracota: no overlay ela é só acento (o "*Cupom*" da pílula, a bolinha do selo), nunca superfície.
- **Etiqueta do @:** a mesma pílula do selo AO VIVO (porcelana, texto cacau, raio de 999px, `shadow-on-video`), logo abaixo da linha (`--ms-space-4`), à esquerda, dentro das laterais da plataforma. Instrument Sans 500, 14px, sem caixa alta, porque o @ distingue maiúsculas. O "@" em `--ms-color-ink-muted` e peso 400, o nome em 500. Padding 8px 16px. Nome longo corta com reticências dentro das laterais (até 30 caracteres cabem).
- **Sem @:** só a linha.
- **Entrada:** a linha se abre do centro para as pontas (`scaleX` de 0 a 1, 800ms, `--ms-ease-out`); o nome desce 0.5rem até o lugar depois de 400ms, em 600ms. Só `transform` e `opacity`. Roda quando a fonte carrega e quando o @ aparece; trocar o @ não repete a entrada.
- **Camadas:** a linha fica abaixo dos avisos de compra (z-index 1), que nunca somem por causa dela.
- **Movimento reduzido:** sem animação.
- **Conteúdo:** o @ que a equipe digitou em "Ao vivo agora". O @ de exemplo ("convidada") existe só na prévia do painel e nunca vai ao ar.
- **Medidas das câmeras:** o painel mostra posição e tamanho de cada metade (0, 0 e 1080 × N; 0, N e 1080 × 1920 − N) e quantos pixels cada uma mantém livres da interface da plataforma (a de cima perde o topo coberto, a de baixo perde os comentários).

## Painel

Tokens do painel de dados (seção 10 de `tokens.css`), acrescentados em 13/12/2026. O painel segue a cara das LPs: porcelana no fundo, cartões brancos, cacau no texto, Playfair itálico só no título da página, terracota uma vez por tela (o número principal ou a ação principal).

### Séries de gráfico

Oito cores numa ordem fixa, ancoradas na terracota: terracota, petróleo, ameixa, ocre, amora, verde, índigo, oliva (`--ms-chart-1` a `--ms-chart-8`). A série 1 é sempre a mais importante do gráfico.

- A ordem é o que garante a leitura por quem tem daltonismo: nunca reordenar, nunca pular, nunca gerar uma nona cor. Da nona série em diante, agrupar em "Outros".
- Em dispersão, mapa e pequenos múltiplos (onde qualquer cor fica ao lado de qualquer outra), usar só as três primeiras.
- Validação (método de dataviz, OKLab ΔE×100, simulação Machado 2009): no claro, pior par vizinho com daltonismo 12,2 e com visão normal 20,2, todas acima de 3:1 sobre porcelana; no escuro, 12,9 e 22,4, todas acima de 3:1 sobre cacau.
- Texto nunca usa a cor da série: valores, rótulos e legendas ficam em `--ms-color-ink` e `--ms-color-ink-muted`.
- `.ms-on-dark` troca as oito para a versão do escuro.

### Status

Positivo (verde), negativo (vermelho), atenção (âmbar) e informação (azul): `--ms-color-positive`, `-negative`, `-warning`, `-info`, com `-soft` para fundo de selo e cartão e `--ms-color-on-*` para texto sobre a cor cheia. Todos passam de 4,5:1 como texto, no claro e no escuro.

- Significado reservado: nunca usar status como cor de série.
- Sempre com seta (▲▼) ou ícone e um rótulo, nunca só a cor.
- A direção depende da métrica: CAC subindo é negativo, receita subindo é positivo.
- Atenção marca dado estimado ou atrasado ("Margem estimada", fonte atrasada). Informação marca "Dados simulados".

### Números e carregamento

- `--ms-font-numeric: tabular-nums` em tabelas, cartões de KPI e eixos (utilitário `tabular` no Tailwind).
- Esqueleto de carregamento em `--ms-skeleton` (o tom forte de cacau), com brilho `--ms-skeleton-shine`, desligado com movimento reduzido. O esqueleto tem o mesmo tamanho do conteúdo final.

### Tailwind e shadcn

- `tailwind.css` transforma os papéis em utilitários (`bg-surface`, `text-ink`, `text-ink-muted`, `bg-brand`, `text-positive`, `bg-negative-soft`, `fill-chart-3`, `font-serif`, `rounded-ms-md`, `shadow-ms-sm`, `tabular`). O acento da marca se chama `brand` para não colidir com o `accent` do shadcn.
- `shadcn.css` aponta as variáveis do shadcn para os papéis: `--primary` é o botão cacau, `--secondary` é o linho, `--muted` e `--accent` são os tons de cacau, `--destructive` é o negativo, `--chart-1…8` são as séries. É a única fonte de cor dos componentes shadcn.

## Do's and Don'ts

### Do:
- **Do** usar porcelana (`#faf4f0`) como fundo e cacau (`#321e1e`) como texto e botão em tudo que é claro.
- **Do** referenciar papéis (`--ms-color-ink`, `--ms-color-surface`) e trocar o contexto com `.ms-on-dark`, em vez de criar variantes por cor.
- **Do** manter uma palavra em Playfair itálico por título editorial (A Regra da Palavra em Itálico).
- **Do** usar a terracota como faixa inteira uma vez por página (A Regra da Terracota Única).
- **Do** trocar o acento para brasa sobre cacau (A Regra da Brasa no Escuro).
- **Do** usar `cubic-bezier(.16, 1, .3, 1)` em toda entrada e revelação.
- **Do** carregar as fontes de `fonts.css` (woff2 local) e esperar `document.fonts.ready` antes do primeiro aviso no overlay.
- **Do** escalar o overlay pela raiz (`--ms-broadcast-root-size`), não componente por componente.

### Don't:
- **Don't** usar preto puro (`#000`) fora da campanha de Black Friday, nem cinza neutro em lugar nenhum.
- **Don't** colocar Playfair em corpo de texto, botão, preço ou rótulo; nem Instrument Sans em título de seção.
- **Don't** usar caixa alta ou negrito em botão.
- **Don't** usar terracota como texto ou acento sobre cacau (2.9:1).
- **Don't** usar brasa em texto menor que 20px sobre fundo claro (3.3:1).
- **Don't** pôr `backdrop-filter`, `filter: blur` ou animação de `top`/`left`/`width` no overlay (A Regra Sem Vidro; OBS só anima bem `transform` e `opacity`).
- **Don't** deixar fundo opaco ou branco na página do overlay fora da tela com fundo da marca (A Regra do Fundo Transparente).
- **Don't** repetir o rótulo editorial acima de toda seção; no máximo um a cada três.
- **Don't** escrever o travessão do rótulo editorial como caractere: é um fio desenhado em CSS.
