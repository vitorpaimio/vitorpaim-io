# Research: Portfólio de Autoridade

**Date**: 2026-04-20 | **Phase**: 0 - Research & Unknowns Resolution

## Research Findings

### 1. Monocromatic Design in TailwindCSS

**Decision**: Usar Tailwind custom theme com apenas escala de cinzas (gray-50 até gray-950) + branco/preto puros.

**Rationale**: 
- TailwindCSS permite sobrescrever cores via `tailwind.config.js`
- Remover todas as cores (blue, red, green, etc.) e manter apenas gray scale
- Usar branco (#ffffff) para backgrounds em dark mode e preto (#000000) para texto
- Animações via transition utilities padrão do Tailwind (suaves por padrão)

**Alternatives Considered**:
- CSS puro com variáveis: mais trabalho, menos manutenível
- Design frameworks especializados (Material Design): vêm com cores default, precisaria customizar muito

**Best Practices Found**:
- Usar dark: prefix do Tailwind para toggle dark/light (neste caso, apenas dark mode)
- Animações de hover/scroll com `duration-300` e `ease-in-out` para smoothness
- Contraste preto/branco natural já atende WCAG AAA (>7:1)

---

### 2. Google Analytics Integration in Next.js 14

**Decision**: Usar `next-gtag` package (wrapper otimizado para Next.js) com gtag.js do Google.

**Rationale**:
- `next-gtag` maneja SSG/SSR automaticamente
- Setup é 3 linhas no _app.tsx
- Eventos customizados fáceis de rastrear (schedule_call_click, social_click, etc.)
- Funciona com App Router do Next.js 14

**Alternatives Considered**:
- Google Analytics 4 (GA4) direto: funciona, mas sem otimizações Next.js
- Plausible Analytics: ótimo para privacy, mas pago

**Implementation Pattern**:
```typescript
// _app.tsx
import { GoogleAnalytics } from "next-gtag";

export default function App({ Component, pageProps }) {
  return (
    <>
      <GoogleAnalytics />
      <Component {...pageProps} />
    </>
  );
}

// Eventos customizados
gtag.event('schedule_call_click', { category: 'engagement' });
```

**Measurement Plan**:
- Page views: automático
- Button clicks (cal.com, social links): eventos customizados via onClick
- Scroll depth: eventos em milestones

---

### 3. Microsoft Clarity Setup

**Decision**: Integrar via script tag global (mais simples) no layout root do Next.js.

**Rationale**:
- Clarity requer apenas um script tag no HTML head
- Não interfere com Next.js rendering
- Session replay automático (sem configuração adicional)
- Heatmaps e click analytics inclusos

**Alternatives Considered**:
- Sentry: mais focado em error tracking (já temos Clarity para UX)
- PostHog: completo mas heavy para um portfólio simples

**Setup Location**: `app/layout.tsx` ou `pages/_document.tsx`

**Configuration**:
```javascript
window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)};
// Script injected in head
```

---

### 4. Cal.com Link Generation & Tracking

**Decision**: Cal.com URL pública + UTM params para rastreamento em Google Analytics.

**Rationale**:
- Cal.com gera URL pública única para calendário (ex: cal.com/vitorpaim)
- URL pode ser aberta em nova aba sem embed
- UTM params permitem rastrear qual campanha/página gerou agendamento

**URL Pattern**:
```
https://cal.com/vitorpaim?utm_source=vitorpaim.io&utm_medium=portfolio&utm_campaign=schedule_call
```

**Tracking Implementation**:
```typescript
const scheduleCallClick = () => {
  gtag.event('schedule_call', {
    button_location: 'contact_section',
    timestamp: new Date().toISOString()
  });
  window.open('https://cal.com/vitorpaim?utm_source=vitorpaim.io&utm_medium=portfolio&utm_campaign=schedule_call', '_blank');
};
```

**Alternatives Considered**:
- Embed cal.com em iframe: possível, mas menos simples e requer cuidado com scroll/mobile
- Form customizado: redundante, cal.com já faz isso bem

---

### 5. WCAG 2.1 Level AA Compliance

**Decision**: Testes automáticos (axe-core em CI/CD) + audit manual em Lighthouse.

**Rationale**:
- WCAG AA requer: contraste >=4.5:1 para texto, navegação por keyboard, screen reader support
- Preto/branco natural = contraste >7:1 (AA+)
- Next.js + semantic HTML padrão = boa base para acessibilidade
- Testes automáticos detectam 80%+ de issues

**Key Requirements**:
1. **Contraste**: Preto texto em branco/cinza claro = OK
2. **Keyboard Navigation**: Links, botões, inputs devem ser focáveis (tabindex natural)
3. **Screen Readers**: Alt text em imagens, labels em forms
4. **Focus Indicators**: Sempre visível (outline ou underline em keyboard nav)
5. **Mobile Accessibility**: Touch targets >=44px, responsivo

**Testing Strategy**:
```bash
# CI/CD para accessibility
npm run test:a11y  # axe-core powered
npm run lighthouse  # Performance + Accessibility report
```

**Tools**:
- `axe-playwright` para testes automáticos
- `axe DevTools` browser extension para auditoria manual
- Lighthouse CI para monitorar ao longo do tempo

**Common AA Failures to Avoid**:
- ❌ Imagens sem alt text
- ❌ Links com texto genérico ("clique aqui")
- ❌ Inputs sem labels
- ❌ Componentes não focáveis (só com mouse)
- ❌ Contraste insuficiente
- ❌ Autoplay video sem controle

---

## Summary of Decisions

| Area | Decision | Rationale | Risk |
|------|----------|-----------|------|
| Styling | TailwindCSS custom gray-scale theme | Simples, manutenível, suporta dark mode | Nenhum, Tailwind é robusto |
| Analytics | Google Analytics via next-gtag | Nativo para Next.js, eventos customizados fáceis | Nenhum, GA é padrão |
| Error Tracking | Microsoft Clarity script tag | Simples setup, session replay automático | Nenhum, script padrão |
| Contact | Cal.com link com UTM params | Simples, sem backend, rastreável | Nenhum, cal.com é confiável |
| Accessibility | axe-core CI + Lighthouse audit | Automático + manual, detecta 80%+ issues | Pequeno: 20% issues manuais |

---

**Status**: ✅ All research items resolved. Ready for Phase 1 Design.
