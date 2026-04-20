# UX & Design Checklist: Portfólio de Autoridade

**Purpose**: Validar qualidade, clareza e completude dos requisitos de UX e design antes de cada PR
**Created**: 2026-04-20
**Feature**: [spec.md](../spec.md)
**Focus**: UX & Design Requirements | **Depth**: PR Review (padrão) | **Audience**: Reviewer
**Exclusions**: backend, APIs, autenticação de usuário

---

## Requirement Clarity — Termos Vagos que Precisam de Definição

- [ ] CHK001 — É "monocromático (preto e branco)" definido com valores exatos de cor (hex ou variáveis de design token, e.g. `#000000`, `#FFFFFF`, `#F5F5F5`)? "Preto e branco" pode incluir grays — o espectro precisa ser explícito. [Ambiguity, Spec §FR-008]

- [ ] CHK002 — É "animações smooth" especificado com parâmetros mensuráveis (duração mínima/máxima, easing function, quais elementos animam e em que triggers)? "Smooth" sem definição técnica não é testável. [Ambiguity, Spec §FR-008]

- [ ] CHK003 — É "destacar visualmente" (para a credencial Asimo Academy) quantificado com posição, tamanho relativo, ou peso tipográfico específico? Sem isso, cada implementador decidirá diferentemente. [Ambiguity, Spec §FR-002]

- [ ] CHK004 — É "visível na seção de contato" (para o botão cal.com) definido com hierarquia visual explícita — é o CTA primário da página? Qual é seu contraste mínimo e tamanho de touch target? [Ambiguity, Spec §FR-003]

- [ ] CHK005 — É "funcionar perfeitamente" (para responsividade) substituído por critérios objetivos e testáveis — como breakpoints específicos (e.g. 320px, 768px, 1280px) e comportamento esperado em cada um? [Ambiguity, Spec §FR-005]

---

## Requirement Completeness — O que Está Faltando

- [ ] CHK006 — Os requisitos definem o comportamento visual dos badges de tecnologia (FR-006): posição relativa ao card, tamanho, estilo (outline, filled, ghost), número máximo por projeto? [Completeness, Gap]

- [ ] CHK007 — Os requisitos especificam o layout da seção "About" (FR-007): foto de Vitor? headline? estrutura de conteúdo? Sem isso, a seção pode ser implementada de formas radicalmente diferentes. [Completeness, Gap]

- [ ] CHK008 — Os requisitos definem se o site tem modo único (sempre dark) ou toggle light/dark? Para WCAG e para o design monocromático, isso é uma decisão com implicações de contraste e UX. [Completeness, Gap]

- [ ] CHK009 — Os requisitos especificam estados visuais dos links sociais (hover, focus, active)? Links interativos sem estados definidos ficam inconsistentes entre componentes. [Completeness, Spec §FR-004]

- [ ] CHK010 — Há requisitos definindo o comportamento visual do hero section (a primeira coisa que o visitante vê)? Hierarquia de título, subtítulo, CTA inicial, e estrutura geral da seção acima da dobra não estão cobertos. [Completeness, Gap]

---

## Requirement Consistency — Inconsistências entre Seções

- [ ] CHK011 — O edge case "Se formulário de contato falhar em enviar, como o visitante é informado?" [Spec §Edge Cases] está desatualizado: o formulário foi substituído por cal.com (Clarification §Session 2026-04-20). O edge case correto seria: "O que acontece se o link cal.com estiver indisponível?" — os requisitos refletem essa mudança? [Conflict, Spec §Edge Cases]

- [ ] CHK012 — SC-004 define sucesso como "3-5 mensagens qualificadas de contato por mês" — mas "mensagens" implica formulário, que foi eliminado. O critério de sucesso para agendamentos via cal.com está definido? [Conflict, Spec §SC-004]

---

## Acceptance Criteria Quality — Mensuráveis e Verificáveis

- [ ] CHK013 — SC-001 define "identificar expertise em 3 segundos" — há um método de medição especificado (e.g. user testing, eye-tracking, pesquisa de 5 segundos)? Sem método, o critério não é verificável antes do lançamento. [Measurability, Spec §SC-001]

- [ ] CHK014 — SC-005 define "avaliado como impressionante/inovador por 90%+" — o método de coleta de feedback está especificado (quem avalia, como, quando)? Critérios subjetivos requerem protocolo de avaliação definido para serem testáveis. [Measurability, Spec §SC-005]

- [ ] CHK015 — SC-002 define "encontrar forma de contato em primeira tentativa" — o threshold de 80% é medido antes ou após lançamento? O método (e.g. usability test, heatmap no Clarity) está documentado? [Measurability, Spec §SC-002]

---

## Scenario Coverage — Fluxos e Estados Não Cobertos

- [ ] CHK016 — Os requisitos definem o estado de carregamento visual da página (skeleton screens, loading indicators) para conexões lentas (dado SC-006: <2s em 3G)? Um portfólio sem loading state definido pode parecer quebrado durante carregamento. [Coverage, Gap]

- [ ] CHK017 — Os requisitos cobrem o comportamento quando uma imagem de projeto falha ao carregar? O edge case menciona "URL/repositório indisponível" mas não o fallback visual do `<img>` quebrado. [Coverage, Spec §Edge Cases]

- [ ] CHK018 — Os requisitos especificam a experiência mobile-first (FR-005 + Assumption): qual é a ordem dos elementos em telas menores? A navegação colapsa em hamburger menu? Há requisito de tap target mínimo (WCAG: 44x44px)? [Coverage, Spec §FR-005, FR-012]

---

## Non-Functional Requirements — Acessibilidade e Performance

- [ ] CHK019 — Os requisitos de WCAG 2.1 Level AA (FR-012) enumeram os critérios específicos obrigatórios para este site: ratio de contraste (4.5:1 para texto), texto alternativo em imagens de projeto, labels em links de redes sociais, e navegação por teclado? Ou apenas referenciam o padrão genericamente? [Completeness, Spec §FR-012]

- [ ] CHK020 — O requisito de performance (SC-006: <2s em 3G) está associado a uma ferramenta de medição acordada (e.g. Lighthouse, WebPageTest) e a uma condição específica (página inteira ou LCP/FCP)? Sem isso, duas medições podem dar resultados opostos. [Measurability, Spec §SC-006]

---

## Notes

- Use `[x]` para marcar itens aprovados durante review de PR
- Itens **CHK011** e **CHK012** são conflitos de consistência de alta prioridade — devem ser resolvidos na spec antes da implementação
- Itens **CHK001**, **CHK002**, **CHK013**, **CHK014** impactam diretamente a testabilidade do design — sem definição, o PR review ficará subjetivo
- Após atualizar a spec, re-executar `/speckit-checklist` para gerar checklists adicionais (e.g. `a11y.md`, `performance.md`)
