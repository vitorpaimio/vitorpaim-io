---
description: "Task list for Portfólio de Autoridade"
---

# Tasks: Portfólio de Autoridade

**Input**: Design documents from `/specs/001-portfolio-autoridade/`
**Prerequisites**: plan.md ✅, spec.md ✅, data-model.md ✅, research.md ✅, contracts/ ✅

**Tests**: Incluídos para componentes críticos (Constituição Princípio I). Testes escritos antes da implementação dos componentes correspondentes.

**Organization**: Tasks agrupadas por user story — cada story é independentemente implementável e testável.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependências)
- **[Story]**: A qual user story esta task pertence (US1, US2, US3, US4)
- Todos os caminhos de arquivo são relativos à raiz do repositório

---

## Phase 1: Setup (Infraestrutura Compartilhada)

**Purpose**: Inicialização do projeto e estrutura base

- [X] T001 Inicializar projeto Next.js 14 com TypeScript — `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir`
- [X] T002 Configurar TailwindCSS com tema monocromático em `tailwind.config.ts` — desabilitar todas as cores cromáticas, manter apenas escala `gray-50` até `gray-950` + `black` e `white`
- [X] T003 Configurar dark/light mode em `tailwind.config.ts` com `darkMode: 'class'` e `globals.css` com variáveis CSS para ambos os temas
- [X] T004 [P] Verificar `tsconfig.json` com `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`
- [X] T005 [P] Criar tipos TypeScript em `src/types/index.ts` — interfaces `Project`, `SocialLink`, `ContactInfo` conforme `data-model.md`
- [X] T006 [P] Configurar `.eslintrc.json` e `.prettierrc` para consistência de código

---

## Phase 2: Fundacional (Pré-requisitos Bloqueantes)

**Purpose**: Dados, providers e shell da aplicação que TODAS as user stories dependem

⚠️ **CRITICAL**: Nenhuma user story pode começar sem esta fase completa

- [X] T007 Criar `src/data/projects.json` com 4-5 projetos de automação reais de Vitor — campos: `id`, `title`, `description`, `technologies[]`, `result`, `imageUrl`, `repositoryUrl?`, `year` (schema em `contracts/data-schema.md`)
- [X] T008 [P] Criar `src/data/social-links.json` com links para Instagram, LinkedIn e GitHub de Vitor — campos: `id`, `platform`, `url`, `icon`, `label`
- [X] T009 [P] Criar `src/data/contact-info.ts` com `CONTACT_INFO` constant — `calComUrl` (URL pública cal.com de Vitor), `callToAction: 'Agendar uma Call'`
- [X] T010 [P] Criar `src/lib/analytics.ts` — funções `trackScheduleCallClick(location)` e `trackSocialLinkClick(platform)` usando `gtag` do Google Analytics
- [X] T011 [P] Criar `src/lib/clarity.ts` — setup do Microsoft Clarity via script tag injetado no `<head>`
- [X] T012 [P] Criar `src/lib/theme.ts` — hook `useTheme()` que lê `prefers-color-scheme`, persiste preferência do usuário em `localStorage` e expõe `toggle()` para alternar dark/light
- [X] T013 Criar `src/components/Navigation.tsx` — header fixo com links âncora (#portfolio, #about, #contact) e toggle dark/light com ícone sun/moon; aria-label no toggle; foco visível via `outline`
- [X] T014 Criar `src/app/layout.tsx` — root layout com `<html>` com suporte a classe `dark`, `ThemeProvider`, injeção de scripts GA e Clarity via `<Script>` do Next.js
- [X] T015 [P] Criar `src/app/globals.css` — reset CSS, variáveis de design tokens para dark/light mode (background, foreground, muted), tipografia base com fonte moderna (ex: Inter ou Geist)

**Checkpoint**: Projeto roda com `npm run dev`, tema dark/light funciona, dados carregam — user stories podem começar em paralelo

---

## Phase 3: User Story 1 — Portfólio de Projetos (Priority: P1) 🎯 MVP

**Goal**: Visitante vê grade de projetos com título, descrição, tecnologias e impacto

**Independent Test**: Abrir http://localhost:3000, rolar até #portfolio, ver ≥4 cards com badges de tecnologias e resultado mensurado

- [X] T016 [US1] Criar `src/components/ProjectCard.tsx` — card com imagem (next/image com alt text descritivo), título, descrição, badges de tecnologias (gray pills), resultado destacado e link opcional para repositório; suporte a dark e light mode
- [X] T017 [P] [US1] Criar `src/components/Portfolio.tsx` — grade responsiva (1 col mobile, 2 col desktop) carregando `projects.json`; exibir skeleton screens (`animate-pulse` do Tailwind) enquanto imagens carregam; heading da seção com id="portfolio"
- [X] T018 [US1] Integrar `Portfolio` na página principal `src/app/page.tsx` como segunda seção (após Hero); adicionar imagens dos projetos em `public/images/projects/`

**Checkpoint**: US1 funcional e testável — portfólio visível com ≥4 projetos reais

---

## Phase 4: User Story 2 — Autoridade Acadêmica (Priority: P1)

**Goal**: Visitante identifica Vitor como professor da Asimo Academy em ≤3s

**Independent Test**: Abrir http://localhost:3000, sem scroll ver título + credencial Asimo Academy; clicar no link Asimo Academy e abrir o site da instituição

- [X] T019 [US2] Criar `src/components/Hero.tsx` — seção fullscreen (min-h-screen) com nome "Vitor Paim", headline "Desenvolvedor de Automações & Professor", sub-headline com crédito "Asimo Academy — maior escola de automação Python do Brasil" como link `target="_blank"`; tipografia bold hierárquica; CTA "Ver Portfólio" com scroll suave para #portfolio
- [X] T020 [P] [US2] Criar `src/components/About.tsx` — seção com bio de Vitor destacando expertise em automação e docência; credencial Asimo Academy com destaque visual (borda, badge ou tipografia diferenciada); id="about"
- [X] T021 [US2] Integrar `Hero` e `About` na página `src/app/page.tsx` — Hero é a primeira seção (above-the-fold), About é acessível pelo menu

**Checkpoint**: US2 funcional — credencial visível imediatamente, clicável, linkando para Asimo Academy

---

## Phase 5: User Story 3 — Contato Direto (Priority: P2)

**Goal**: Visitante encontra e usa o botão cal.com em ≤10 segundos

**Independent Test**: Abrir http://localhost:3000, navegar para #contact, clicar "Agendar uma Call" e cal.com abrir em nova aba

- [X] T022 [US3] Criar `src/components/Contact.tsx` — seção com heading "Vamos Conversar?", botão primário "Agendar uma Call" abrindo `CONTACT_INFO.calComUrl` em `target="_blank"` com `rel="noopener noreferrer"`; ao clicar, chamar `trackScheduleCallClick('contact_section')`; foco visível no botão; id="contact"
- [X] T023 [P] [US3] Adicionar fallback em `src/components/Contact.tsx` — texto **sempre visível** abaixo do botão cal.com: "Prefere o Instagram? Me chama por lá" com link para Instagram; não é condicional (cal.com abre em nova aba e o site não detecta o retorno do visitante)
- [X] T024 [US3] Integrar `Contact` na página `src/app/page.tsx` como penúltima seção (antes do footer)

**Checkpoint**: US3 funcional — botão cal.com visível, clicável, abre em nova aba sem erros

---

## Phase 6: User Story 4 — Redes Sociais (Priority: P2)

**Goal**: Visitante encontra e acessa links sociais sem fricção

**Independent Test**: Abrir http://localhost:3000, rolar até o footer e ver ícones para Instagram, LinkedIn e GitHub com links corretos abrindo em nova aba

- [X] T025 [US4] Criar `src/components/SocialLinks.tsx` — lista de ícones sociais carregando `social-links.json`; cada link com `aria-label` do campo `label`, `target="_blank"`, `rel="noopener noreferrer"`; `trackSocialLinkClick(platform)` no onClick; foco visível no hover/focus
- [X] T026 [P] [US4] Criar `src/components/Footer.tsx` — footer com `<SocialLinks />`, copyright "© {year} Vitor Paim", e links âncora de navegação para as seções
- [X] T027 [US4] Integrar `SocialLinks` dentro de `src/components/Contact.tsx` (abaixo do botão cal.com) e `Footer` em `src/app/page.tsx` como última seção

**Checkpoint**: US4 funcional — todos os links sociais clicáveis, abrem perfis corretos em nova aba

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Acessibilidade, performance, SEO e qualidade final

- [ ] T028 [P] Auditar contraste em dark e light mode em todos os componentes em `src/components/` — garantir ratio ≥4.5:1 para texto normal e ≥3:1 para texto grande usando DevTools ou axe browser extension
- [ ] T029 [P] Verificar alt text descritivo em todas as `<Image>` em `src/components/ProjectCard.tsx` e campo `imageUrl` em `src/data/projects.json` — alt text deve descrever o projeto, não ser genérico
- [ ] T030 [P] Auditar navegação por teclado (Tab order, Enter em links/botões, foco visível) em `src/components/Navigation.tsx`, `Contact.tsx`, `SocialLinks.tsx` e toggle dark/light
- [ ] T031 [P] Verificar touch targets ≥44×44px em viewport mobile (375px) em `src/components/Contact.tsx` (botão cal.com) e `SocialLinks.tsx` (ícones sociais)
- [X] T032 Rodar Lighthouse CI em `http://localhost:3000` — garantir Performance ≥90, Accessibility ≥95, Best Practices ≥90; LCP <2s em preset 3G simulado
- [X] T033 [P] Otimizar todas as imagens de projetos em `public/images/projects/` com formato WebP e tamanhos responsivos via `next/image` com `sizes` prop em `src/components/ProjectCard.tsx`
- [X] T034 [P] Adicionar meta tags SEO em `src/app/layout.tsx` — title "Vitor Paim | Desenvolvedor de Automações", description, OG tags (og:title, og:description, og:image), canonical URL
- [ ] T035 Validar 0 broken links manualmente — testar: link Asimo Academy, cal.com, Instagram, LinkedIn, GitHub; confirmar todos retornam 200
- [X] T039 [P] Implementar animações smooth em `src/app/globals.css` e componentes — hover transitions `duration-200 ease-in-out` em links e botões; fade-out dos skeleton screens ao carregar imagens; scroll reveal suave nas seções via CSS `transition` (sem bibliotecas externas); garantir `prefers-reduced-motion` respeita preferência de acessibilidade

---

## Phase 8: Testes de Componentes (Constituição — Princípio I)

**Purpose**: Satisfazer o Princípio I da Constituição (Test-First). Testes devem ser escritos e confirmados como FALHANDO antes da implementação dos componentes correspondentes.

> **Nota de processo**: Idealmente estes testes precedem T016, T022 e T025. Como os componentes podem já estar implementados, confirme que os testes passam após execução.

- [X] T036 [P] Escrever testes em `src/components/ProjectCard.test.tsx` — renderiza título, descrição e badges de tecnologias; link de repositório não aparece quando ausente; imagem tem alt text; componente passa com dados mock de `projects.json`
- [X] T037 [P] Escrever testes em `src/components/Contact.test.tsx` — botão cal.com renderiza com href correto; atributo `target="_blank"` presente; `rel="noopener noreferrer"` presente; texto fallback de Instagram visível
- [X] T038 [P] Escrever testes em `src/components/Navigation.test.tsx` — toggle dark/light renderiza; aria-label presente no toggle; links de navegação (#portfolio, #about, #contact) presentes no DOM

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sem dependências — começar imediatamente
- **Fundacional (Phase 2)**: Depende de Setup completo — **bloqueia todas as user stories**
- **US1 + US2 (Phases 3-4)**: Ambas P1 — podem rodar em paralelo após Phase 2
- **US3 + US4 (Phases 5-6)**: Ambas P2 — podem rodar em paralelo após Phase 2 (independentes de US1/US2)
- **Polish (Phase 7)**: Depende de todas as user stories concluídas

### User Story Dependencies

- **US1 (P1)**: Independente; depende apenas de Phase 2
- **US2 (P1)**: Independente; depende apenas de Phase 2; pode rodar em paralelo com US1
- **US3 (P2)**: Independente; depende apenas de Phase 2; integra `CONTACT_INFO` de T009
- **US4 (P2)**: Independente; depende apenas de Phase 2; integra `social-links.json` de T008; T027 integra com US3

### Within Each User Story

- Componente base → Componente agregador → Integração na página
- Tarefas marcadas `[P]` dentro da mesma story podem rodar em paralelo

### Parallel Opportunities

Após Phase 2:
```
Developer A → US1 (T016, T017, T018)
Developer B → US2 (T019, T020, T021)
Developer C → US3 + US4 (T022-T027)
```

---

## Parallel Execution Example: Phase 2 (Fundacional)

```
# Rodar juntos (arquivos distintos, sem dependências entre si):
T008: src/data/social-links.json
T009: src/data/contact-info.ts
T010: src/lib/analytics.ts
T011: src/lib/clarity.ts
T012: src/lib/theme.ts
T015: src/app/globals.css

# Rodar em sequência (T013 usa theme.ts de T012, T014 depende de T013):
T007 → T013 → T014
```

---

## Implementation Strategy

### MVP (US1 + US2 apenas — P1 stories)

1. ✅ Completar Phase 1: Setup
2. ✅ Completar Phase 2: Fundacional
3. ✅ Completar Phase 3: US1 Portfólio
4. ✅ Completar Phase 4: US2 Autoridade Acadêmica
5. **PARAR e VALIDAR**: Abrir no browser, conferir portfólio + credencial Asimo visível
6. Fazer demo / mostrar para alguém — site já entrega valor

### Entrega Incremental

1. MVP (US1 + US2) → validar → deploy provisório
2. Adicionar US3 (Contato) → validar botão cal.com → deploy
3. Adicionar US4 (Redes Sociais) → validar links → deploy
4. Polish (Phase 7) → validar Lighthouse + WCAG → deploy final

---

## Notes

- `[P]` = arquivos distintos, sem dependência entre si — podem ser implementados ao mesmo tempo
- `[USn]` = mapeia task para a user story correspondente para rastreabilidade
- Cada story deve ser testada independentemente antes de avançar para a próxima
- Commitar após cada task ou grupo lógico (conforme Princípio IV da Constituição)
- T007 requer conteúdo real de Vitor (projetos, links sociais, URL cal.com) — prioridade no início
