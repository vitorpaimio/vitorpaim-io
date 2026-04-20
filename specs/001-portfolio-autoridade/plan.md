# Implementation Plan: Portfólio de Autoridade

**Branch**: `001-portfolio-autoridade` | **Date**: 2026-04-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-portfolio-autoridade/spec.md`

## Summary

Transformar vitorpaim.io em um portfólio técnico que demonstra autoridade em automação, permitindo visitantes agendarem calls via cal.com. O design é monocromático (escala gray-50→gray-950) com dark e light mode — padrão via `prefers-color-scheme`, alternável via toggle no header. Integra Google Analytics e Microsoft Clarity para observabilidade. A implementação prioriza P1 stories (portfólio + credencial Asimo) antes de P2 (contato + redes sociais).

## Technical Context

**Language/Version**: TypeScript 5.x com Node.js 18+  
**Primary Dependencies**: Next.js 14+ (React 18) + TailwindCSS para styling monocromático  
**Storage**: JSON estático (estrutura data/ com array de projetos) - não requer database  
**Testing**: Jest + React Testing Library para testes de componentes  
**Target Platform**: Web (browser, mobile-responsive)  
**Project Type**: Web application (landing page + portfolio showcase)  
**Performance Goals**: <2s load time em conexão 3G (SC-006)  
**Constraints**: WCAG 2.1 Level AA, monocromático preto/branco, sem cores secundárias  
**Scale/Scope**: 1 site, ~5 projetos no portfólio, 4 seções principais (Hero, About, Portfolio, Contact), mobile-first

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Princípios Aplicáveis

✅ **I. Testes em Primeiro Lugar**: Componentes React serão desenvolvidos com testes unitários (Jest) antes de implementação completa.

✅ **II. Componentes Bem Definidos**: Componentes React serão independentes, reutilizáveis (Hero, ProjectCard, SocialLinks, ContactButton) com interfaces claras.

✅ **III. TypeScript Rigoroso**: `tsconfig.json` com `strict: true`, sem `any` implícitos, tipos precisos em todos os componentes.

✅ **IV. Iteração Rápida**: Desenvolvimento em sprints pequenos (Hero → About → Portfolio → Contact) com commits atômicos após cada seção.

✅ **V. APIs Claras e Integração**: Integração clara com cal.com (link em nova aba), Google Analytics (eventos de tracking), Microsoft Clarity (session replay).

### Gate Assessment

✅ **PASSED** - Nenhuma violação detectada. Feature alinha com todos os princípios fundamentais.

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-autoridade/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
└── contracts/           # Phase 1 output (/speckit.plan command, pode estar vazio para site estático)
```

### Source Code (repository root)

```text
# Single project web application — Next.js 14 App Router

src/
├── app/
│   ├── layout.tsx                  # Root layout com ThemeProvider, scripts GA e Clarity
│   ├── page.tsx                    # Página principal (Hero, About, Portfolio, Contact, Footer)
│   └── globals.css                 # Design tokens dark/light mode, tipografia base
├── components/
│   ├── Hero.tsx                    # Seção principal com apresentação e CTA
│   ├── About.tsx                   # Bio e credencial Asimo Academy
│   ├── Portfolio.tsx               # Grade de projetos com skeleton screens
│   ├── ProjectCard.tsx             # Componente individual de projeto
│   ├── Contact.tsx                 # Seção com botão cal.com e fallback Instagram
│   ├── SocialLinks.tsx             # Links para Instagram/LinkedIn/GitHub
│   ├── Navigation.tsx              # Header fixo com toggle dark/light
│   └── Footer.tsx                  # Footer com copyright e SocialLinks
├── data/
│   ├── projects.json               # Array de 4-5 projetos de automação
│   ├── social-links.json           # Array de redes sociais
│   └── contact-info.ts             # CONTACT_INFO constant com URL cal.com
├── lib/
│   ├── analytics.ts                # Funções gtag para rastreamento de eventos
│   ├── clarity.ts                  # Setup Microsoft Clarity
│   └── theme.ts                    # Hook useTheme() com prefers-color-scheme + localStorage
└── types/
    └── index.ts                    # Interfaces Project, SocialLink, ContactInfo

public/
├── images/
│   ├── projects/                   # Screenshots/imagens dos 5 projetos
│   └── social-icons/               # Ícones para Instagram, LinkedIn, etc.

tests/
├── components/
│   ├── Hero.test.tsx
│   ├── Portfolio.test.tsx
│   └── Contact.test.tsx
└── integration/
    └── main-page.test.tsx          # Teste E2E da página principal

.github/
├── workflows/
│   ├── lighthouse.yml              # CI para performance (Lighthouse)
│   ├── accessibility.yml           # CI para WCAG compliance (axe)
│   └── deploy.yml                  # CI/CD para deploy

package.json
tsconfig.json                        # strict: true
next.config.js
tailwind.config.js
```

**Structure Decision**: Single project Next.js web app. Escolhido porque:
- Portfólio é um site simples e focado (não precisa de backend separado)
- Next.js fornece routing automático, SSG (Static Site Generation), e integração fácil com analytics
- TailwindCSS permite design monocromático sem escrever CSS manual
- Dados dos projetos podem ser armazenados em JSON estático (não requer database)

## Phase 0: Research

### Research Tasks

1. **Best practices for monocromatic design in TailwindCSS**
   - Como configurar Tailwind para restringir apenas preto/branco?
   - Como fazer animações suaves mantendo monocromático?

2. **Google Analytics integration in Next.js 14**
   - Qual é a forma recomendada de integrar GA em Next.js?
   - Como rastrear eventos específicos (clique em cal.com)?

3. **Microsoft Clarity setup and best practices**
   - Como integrar Clarity em Next.js?
   - Qual é a configuração padrão de session recording?

4. **Cal.com link generation and tracking**
   - Como gerar URL pública e rastreável do cal.com?
   - Como adicionar UTM params para analytics?

5. **WCAG 2.1 Level AA compliance for web apps**
   - Quais são os requisitos críticos para AA (contraste, keyboard nav, screen reader)?
   - Como testar compliance automaticamente?

**Output Expected**: `research.md` com decisões e rationales para cada item

## Phase 1: Design & Contracts

### 1. Data Model (`data-model.md`)

**Entities to define:**
- **Project**: Portfólio project showcase
  - Fields: id, title, description, technologies[], result, imageUrl, repositoryUrl?, year
  - Validation: title e description required; technologies é array de strings; year é number (2020-2026)
  
- **SocialLink**: Link para rede social
  - Fields: platform (Instagram, LinkedIn, GitHub), url, icon
  - Validation: platform deve ser um dos valores conhecidos; url deve ser URL válida

- **ContactInfo**: Informações de contato
  - Fields: calComUrl, email, phone (opcional)
  - Validation: calComUrl é URL obrigatória; email é valid email

### 2. Interface Contracts (`contracts/`)

Nota: Este é um site estático, não expõe APIs públicas. Porém, documentaremos:
- **Data Schema**: JSON structure para projects.json e social-links.json
- **Analytics Events**: Eventos que serão rastreados (page_view, schedule_call_click, social_click)
- **Component Props**: TypeScript interfaces para cada componente

### 3. Technical Decisions

- **Framework**: Next.js 14 com App Router
- **Styling**: TailwindCSS com tema custom monocromático (gray-100 a gray-950)
- **Analytics**: Google Analytics via gtag.js + next-gtag
- **Error Tracking**: Microsoft Clarity via script tag
- **Deployment**: Vercel (nativo com Next.js) ou GitHub Pages (SSG)
- **Testing**: Jest + React Testing Library
- **Code Quality**: ESLint + Prettier
- **Accessibility**: axe-core para CI/CD

### 4. Agent Context Update

Após Phase 1, executar:
```bash
./.specify/scripts/bash/update-agent-context.sh claude
```

Isto atualizará `.github/agents/claude.agent.md` com:
- Stack: Next.js 14, TypeScript, TailwindCSS, Google Analytics, Microsoft Clarity
- Constraints: WCAG 2.1 AA, monocromático, dark mode
- Key integrations: cal.com, Analytics, Clarity

**Output Expected**: 
- `research.md` (Phase 0)
- `data-model.md` (Phase 1)
- `contracts/` (Phase 1)
- `quickstart.md` (Phase 1)
- Updated `.github/agents/claude.agent.md`

## Complexity Tracking

No violations of Constitution detected. No complexity justifications needed.

## Next Phase

Após Phase 1 design (quando research.md, data-model.md, quickstart.md estiverem prontos):

1. Use `/speckit-tasks` para gerar tasks.md com todas as tarefas de implementação
2. Use `/speckit-implement` para começar a implementar conforme tasks.md

---

**Status**: Phase 0 & Phase 1 Design ready for execution
**Next Command**: Run Phase 0 research + Phase 1 design artifact generation
