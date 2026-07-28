# Prompt Antigravity — Landing Page Edna Simeão Psicóloga

Crie uma landing page completa em **React com Next.js e Tailwind CSS**, usando os
componentes da biblioteca **shadcn/ui** (https://ui.shadcn.com/docs/components)
sempre que possível (Button, Card, Accordion, Avatar, Carousel, Badge, Separator, etc.).

O objetivo único desta página é converter visitantes em **agendamentos de sessão online
via WhatsApp**. Todo CTA principal deve levar para o WhatsApp com mensagem pré-preenchida.

---

## 1. Sobre a profissional (contexto para gerar o conteúdo)

- **Nome:** Edna Simeão
- **Registro:** CRP 06/128605
- **Formação em andamento:** Pós-graduanda em Altas Habilidades/Superdotação e em
  Terapia Cognitivo-Comportamental (TCC)
- **Especialidades / público-alvo:**
  1. **Maternidade** — apoio psicológico para mulheres na maternidade (gestação, pós-parto,
     sobrecarga materna, culpa materna, retorno ao trabalho, maternidade solo, etc.)
  2. **Menopausa** — acompanhamento psicológico de mulheres no climatério/menopausa
     (mudanças de humor, identidade, autoestima, ansiedade nessa fase)
  3. **Altas Habilidades/Superdotação** — avaliação e acompanhamento psicológico de
     pessoas com altas habilidades (crianças, adolescentes ou adultos — adapte a cópia
     para deixar isso claro ou peça para a IA generalizar como "identificação e suporte
     psicológico em Altas Habilidades")
- **Abordagem:** Terapia Cognitivo-Comportamental (TCC)
- **Modalidade de atendimento:** 100% online
- **Localização (para fins de credibilidade/Google Meu Negócio):** Araras, SP

> Observação: como não temos acesso ao conteúdo textual/fotográfico do Instagram da
> profissional, gere as três seções de "para quem é essa terapia" com base nas três
> especialidades acima. Se precisar de mais contexto sobre qualquer uma das dores
> específicas de cada público, pergunte antes de inventar detalhes clínicos.

---

## 2. Referência estrutural (layout)

Use como referência de estrutura, hierarquia visual e fluxo de seções a landing page
da Juliana Dal Mago (psicóloga, mesmo tipo de proposta — atendimento online + WhatsApp):
https://julianadalmago.com.br/

Estrutura de seções a seguir (adaptando o conteúdo para Edna):

1. **Header fixo/sticky** — logo (nome "Edna Simeão" + "Psicóloga Clínica" como
   subtítulo pequeno), menu (O tratamento, Sobre mim, Depoimentos, Perguntas frequentes),
   botão CTA "Agendar" no canto direito
2. **Hero** — headline forte + subheadline explicando as 3 especialidades + CTA
   primário "Entre em contato" (WhatsApp) + foto da profissional à direita
3. **Seção "Essa terapia é para você que"** — grid de 3 cards (um por especialidade:
   Maternidade, Menopausa, Altas Habilidades), com ícone (lucide-react, outline),
   título e descrição curta de 2-3 linhas cada
4. **Seção "Venha conhecer meu trabalho"** — bloco com selo de credibilidade
   (ex: "+X mulheres atendidas" — usar placeholder editável), abordagem TCC explicada
   em bullets (avaliação inicial, plano terapêutico, técnicas baseadas em evidências,
   acompanhamento contínuo) + CTA secundário
5. **Seção "Sobre mim"** — bio da Edna (CRP 06/128605, formação em TCC e Altas
   Habilidades, abordagem, propósito) + foto + CTA "Entre em contato"
6. **Depoimentos** — carrossel/card de depoimentos (usar 2-3 placeholders com nota,
   texto de exemplo e "X meses atrás", estilo review do Google, com estrelas)
7. **Instagram** — grid de 3 posts/reels (imagens placeholder) + botão para o perfil
   `@ednasimeao` (link: https://www.instagram.com/ednasimeao/)
8. **FAQ (Perguntas frequentes)** — usar o componente `Accordion` do shadcn com
   perguntas como: "Como funciona a primeira sessão?", "Como sei se esse tipo de
   atendimento é para mim?", "Quanto tempo dura o processo terapêutico?", "O
   atendimento é 100% online?", "Como faço para agendar?"
9. **Localização e Google Meu Negócio** — seção final com:
   - Endereço: R. Mogi-Mirim, 106 - Centro, Araras - SP, 13600-000
   - Link do perfil no Google Meu Negócio (para avaliações): https://share.google/Iz6mpDM969eGouZO0
   - Horário de atendimento (tabela ou lista):
     - Segunda-feira: 13:00–21:00
     - Terça-feira: 13:00–21:00
     - Quarta-feira: 09:00–21:00
     - Quinta-feira: 13:00–21:00
     - Sexta-feira: 13:00–21:00
     - Sábado: Fechado
     - Domingo: Fechado
   - Um mapa incorporado (iframe do Google Maps, endereço acima) ou, alternativamente,
     um card com o endereço + botão "Ver no Google Maps" + botão "Avaliar no Google"
     apontando para o link do Google Meu Negócio acima
10. **Footer** — nome, CRP, link de política de privacidade (placeholder), copyright
    "© 2026 Todos os direitos reservados", ícones sociais (Instagram, WhatsApp)

Inclua também um **botão flutuante fixo de WhatsApp** (canto inferior direito, ícone
de WhatsApp) visível durante toda a rolagem da página, como reforço de CTA.

---

## 3. CTA de agendamento (WhatsApp) — regra principal

O CTA principal da página inteira é o **agendamento via WhatsApp**. Todos os botões de
"Entre em contato", "Agendar", "Fale comigo" e o botão flutuante devem apontar para:

```
https://wa.me/5519999880374?text=Ol%C3%A1%2C%20Edna!%20Encontrei%20seu%20site%20e%20gostaria%20de%20agendar%20uma%20sess%C3%A3o.
```

(Número: +55 19 99988-0374 — ajuste a formatação do link `wa.me` removendo
caracteres não numéricos e mantendo o "55" do Brasil na frente.)

Use uma mensagem pré-preenchida amigável e call-to-action clara. Pode variar o texto
da mensagem entre os diferentes botões (ex: um botão de FAQ pode ter mensagem
"Tenho uma dúvida antes de agendar minha sessão").

---

## 4. Identidade visual

### Cores (usar como CSS variables/tokens do Tailwind)

| Token | Hex | Uso sugerido |
|---|---|---|
| `primary` | `#B80065` | CTAs, destaques de headline, ícones ativos, links |
| `primary-light` | variações mais claras de `#B80065` (ex: `#D6338C`, `#F2D9E6`) | hover, backgrounds suaves, badges |
| `neutral-200` | `#CFCECC` | backgrounds alternados, superfícies |
| `neutral-400` | `#B5ADAB` | texto secundário, bordas suaves |
| `black` | `#000000` (ou um quase-preto, ex: `#1A1A1A`) | texto principal |
| `white` | `#FFFFFF` | fundo principal |
| `accent-brown-light` | `#B8825E` | acentos quentes, detalhes ilustrativos |
| `accent-brown-dark` | `#764928` | acentos quentes escuros, texto sobre fundo claro |

Regras de uso:
- Fundo predominantemente claro/branco, alternando com `#CFCECC` entre seções
  (mesma lógica editorial da referência: luminoso, acessível, bastante espaço em branco)
- `#B80065` é a cor de destaque principal — usar em CTAs (botões pill), palavras-chave
  de headline, ícones ativos e pequenos acentos (badges, sublinhados)
- `#B8825E` e `#764928` podem ser usados em elementos ilustrativos/orgânicos de fundo
  (formas suaves, blobs, como as folhas verdes da referência, mas adaptadas a essa
  paleta terrosa/rosa)
- Nunca usar preto puro em texto — usar um quase-preto (`#1A1A1A`) para conforto de leitura
- Sombras suaves e quase imperceptíveis, cantos arredondados (radius generoso em
  botões — pill — e cards com radius médio)

### Tipografia

- **Poppins** — todos os títulos (H1, H2, H3), headlines, nomes de seção. Peso 600-800.
- **Inter** — todo o corpo de texto, descrições, botões, navegação, FAQ. Peso 400-500.
- Importar ambas via `next/font/google`.

### Iconografia

- `lucide-react`, estilo outline (linhas finas), nunca ícones preenchidos/sólidos.

---

## 5. Tom de voz do conteúdo gerado

Ao escrever qualquer texto de headline, descrição, bio ou FAQ:

- Português do Brasil, linguagem simples e acolhedora, sem jargão técnico de psicologia
- Tom próximo, empático e acolhedor (o público é majoritariamente mulheres em momentos
  de transição de vida — maternidade, menopausa — ou famílias buscando entender altas
  habilidades)
- **Nunca usar travessões (—) no texto.** Usar vírgulas, pontos ou parênteses no lugar.
- Frases curtas, diretas, sem parecer "vendedor" — o tom deve soar como uma
  profissional que entende e quer ajudar de verdade
- CRP 06/128605 deve aparecer perto do nome da Edna (abaixo do nome, como na referência)

---

## 6. Fotos e imagens

A página deve ter placeholders claros (comentários no código indicando
`{/* FOTO: Edna sorrindo, ambiente clean */}`) nos seguintes pontos, para depois
substituir pelas fotos reais da Edna:

- Foto principal do Hero
- Foto na seção "Sobre mim"
- Fotos ilustrativas na seção "Venha conhecer meu trabalho" (2 fotos menores, estilo
  bastidores/atendimento, como na referência)
- 3 imagens de capa para os posts/reels do Instagram (podem ser placeholders com
  overlay de texto, como na referência)

Usar `next/image` com `alt` descritivo em todas.

---

## 7. Responsividade e acessibilidade

- Mobile-first, totalmente responsivo (breakpoints padrão do Tailwind)
- Contraste de texto adequado (WCAG AA) respeitando a paleta acima
- Botão flutuante de WhatsApp não deve cobrir conteúdo importante em telas pequenas
- Todos os componentes interativos (accordion do FAQ, carrossel de depoimentos)
  devem ser acessíveis via teclado

---

## 8. Estrutura técnica esperada

- Next.js (App Router)
- Tailwind CSS com tokens de cor customizados no `tailwind.config`
- Componentes shadcn/ui instalados conforme necessário (`button`, `card`, `accordion`,
  `avatar`, `badge`, `separator`, `carousel`)
- Componentização por seção (`<Hero />`, `<TerapiaParaVoce />`, `<SobreMim />`,
  `<Depoimentos />`, `<Instagram />`, `<FAQ />`, `<Localizacao />`, `<Footer />`,
  `<WhatsappFloatButton />`)
- SEO básico: `<title>`, meta description, Open Graph tags com nome "Edna Simeão
  Psicóloga" e foco em maternidade, menopausa e altas habilidades

---

## 9. Dados de contato (usar exatamente estes, sem inventar)

- **WhatsApp:** +55 19 99988-0374
- **Endereço:** R. Mogi-Mirim, 106 - Centro, Araras - SP, 13600-000
- **Google Meu Negócio (avaliações):** https://share.google/Iz6mpDM969eGouZO0
- **Instagram:** https://www.instagram.com/ednasimeao/ (@ednasimeao)
- **CRP:** 06/128605
- **Horário de atendimento:**
  - Segunda a sexta: conforme tabela da seção 2, item 9 (varia entre 09:00 e 21:00
    dependendo do dia; quarta-feira abre mais cedo, às 09:00)
  - Sábado e domingo: fechado

Não invente e-mail, CNPJ ou outros dados de contato que não estejam listados acima.
