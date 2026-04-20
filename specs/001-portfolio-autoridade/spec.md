# Feature Specification: Portfólio de Autoridade

**Feature Branch**: `001-portfolio-autoridade`  
**Created**: 2026-04-20  
**Status**: Draft  
**Input**: Transformar site pessoal em portfólio que demonstra autoridade técnica e facilita contato

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar Portfólio de Projetos (Priority: P1)

Um visitante chega ao site e quer entender a experiência técnica de Vitor. Ele visualiza uma seção de portfólio que showcasa projetos de automação, demonstrando expertise e autoridade. O design deve ser visualmente impressionante e tecnológico, refletindo a sofisticação dos projetos.

**Why this priority**: A credibilidade profissional e demonstração de expertise é fundamental para o site ser um diferencial. Sem o portfólio visível, o site perde seu propósito principal de autoridade.

**Independent Test**: Visitante consegue acessar a seção de portfólio, ver pelo menos 3-5 projetos com descrição clara de tecnologias usadas e impacto, e compreender o nível técnico de Vitor em automação.

**Acceptance Scenarios**:

1. **Given** um visitante acessa o site, **When** clica/navega para portfólio, **Then** vê uma lista organizada de projetos com título, descrição, tecnologias e resultados
2. **Given** um projeto está exibido, **When** o visitante visualiza, **Then** consegue entender o escopo técnico, desafios resolvidos e impacto do projeto
3. **Given** o portfólio está carregado, **When** o visitante visualiza em dispositivos diferentes, **Then** o design é responsivo e mantém impacto visual

---

### User Story 2 - Demonstrar Autoridade Acadêmica (Priority: P1)

Um recrutador ou aluno potencial quer validar credibilidade de Vitor. Deve haver destaque claro que Vitor é professor na Asimo Academy (maior escola de automação Python do Brasil), reforçando autoridade e expertise.

**Why this priority**: A posição como professor é um diferencial importante e deve ser imediatamente visível. Valida expertise e diferencia Vitor de outros desenvolvedores.

**Independent Test**: Visitante visualiza claramente que Vitor é professor na Asimo Academy com link/informação sobre a instituição, entendendo imediatamente seu nível de expertise.

**Acceptance Scenarios**:

1. **Given** um visitante acessa o site, **When** visualiza a página, **Then** vê destaque claro sobre posição como professor na Asimo Academy
2. **Given** a informação sobre Asimo Academy está visível, **When** clica no link/nome, **Then** acessa informações ou site da instituição
3. **Given** o visitante navega pelo portfólio, **When** vê projetos e experiência, **Then** consegue conectar com a credibilidade de professor

---

### User Story 3 - Contato Direto (Priority: P2)

Um recrutador ou potencial cliente quer entrar em contato com Vitor. Deve haver uma forma clara e acessível de iniciar uma conversa, com múltiplas opções de contato.

**Why this priority**: O objetivo final é gerar oportunidades. Sem mecanismo de contato óbvio, visitantes interessados desistem. Porém, o portfólio (P1) vem primeiro para criar interesse.

**Independent Test**: Visitante consegue encontrar o botão de agendamento cal.com em menos de 10 segundos e clicar para abrir a agenda de Vitor em nova aba.

**Acceptance Scenarios**:

1. **Given** um visitante está interessado, **When** procura forma de contato, **Then** encontra claramente link cal.com para agendar uma call
2. **Given** o visitante clica no link cal.com, **When** é redirecionado para agenda de Vitor, **Then** consegue selecionar horário e confirmar chamada
3. **Given** o visitante agendou uma call, **When** o horário se aproxima, **Then** recebe confirmação e link para a chamada (via cal.com)

---

### User Story 4 - Conectar com Redes Sociais (Priority: P2)

Um visitante que se conecta com Vitor no site quer aprofundar relacionamento e seguir seu conteúdo. Links para Instagram e outras redes sociais devem estar presentes para criar continuidade de engajamento.

**Why this priority**: Redes sociais amplificam autoridade e permitem relacionamento contínuo. Importa, mas vem depois do portfólio e contato direto em prioridade.

**Independent Test**: Visitante identifica links para Instagram e outras redes sociais em local visível, consegue clicar e seguir Vitor sem fricção.

**Acceptance Scenarios**:

1. **Given** um visitante está no site, **When** procura links sociais, **Then** encontra ícones para Instagram e outras plataformas
2. **Given** um link social é clicado, **When** visitante navega, **Then** é levado para perfil correto de Vitor sem erros
3. **Given** o visitante segue nas redes, **When** acessa posterior mente, **Then** vê conteúdo de autoridade que complementa portfólio

---

### Edge Cases

- Estado de loading: conteúdo above-the-fold (hero, bio) carrega imediatamente; seção de projetos exibe skeleton screens enquanto imagens carregam
- O que acontece se um projeto tem URL/repositório indisponível? (Sistema deve indicar claramente ou usar descrição textual)
- Como o site se comporta se Instagram/rede social for desativado? (Link deve estar funcional ou indicar alternativa)
- O que acontece se o link cal.com estiver temporariamente indisponível? (Exibir mensagem indicando indisponibilidade ou fallback para email/Instagram)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Site DEVE exibir uma seção de Portfólio com no mínimo 4-5 projetos de automação com título, descrição, tecnologias usadas e resultado/impacto
- **FR-002**: Site DEVE destacar visualmente que Vitor é professor na Asimo Academy com link para informações da instituição
- **FR-003**: Visitantes DEVEM conseguir agendar uma call com Vitor através de botão/link que abre cal.com em nova aba, visível na seção de contato
- **FR-004**: Site DEVE incluir links acessíveis para Instagram e outras redes sociais relevantes no footer ou seção de contato
- **FR-005**: Portfólio DEVE ser responsivo e funcionar perfeitamente em desktop, tablet e mobile
- **FR-006**: Cada projeto no portfólio DEVE incluir badges/tags visuais das tecnologias usadas (Python, Automação, RPA, etc.)
- **FR-007**: Site DEVE incluir uma seção "About" ou "Bio" clara que comunique expertise em automação e docência
- **FR-008**: Design DEVE ser monocromático com paleta restrita à escala de cinzas (preto `#000`, branco `#fff`, e tons intermediários `gray-50` até `gray-950`) — sem nenhuma cor cromática. Suporta dark e light mode com `prefers-color-scheme` + toggle manual no header. Estética moderna (tipografia bold, espaçamento generoso, animações smooth). Nenhum tom fora do eixo preto-branco é permitido.
- **FR-010**: Site DEVE incluir Google Analytics para rastrear conversões (cliques em cal.com, views de projetos) e traffic
- **FR-011**: Site DEVE incluir Microsoft Clarity para error tracking, session replay e monitoramento de UX
- **FR-012**: Site DEVE atender WCAG 2.1 Level AA com os seguintes critérios obrigatórios para este projeto: (1) contraste de texto ≥4.5:1 em dark mode e light mode; (2) alt text descritivo em todas as imagens de projetos; (3) aria-label em todos os links de redes sociais; (4) foco visível (`outline`) no toggle dark/light, botão cal.com e links de navegação ao navegar por teclado; (5) toda a página navegável via Tab sem armadilhas de foco; (6) touch targets ≥44×44px em mobile

### Key Entities

- **Project**: Representa um projeto do portfólio com propriedades como nome, descrição, tecnologias, resultado, imagem, link (opcional)
- **Social Link**: Representa link para rede social com plataforma (Instagram, LinkedIn, etc.) e URL

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos visitantes conseguem identificar expertise de Vitor em automação em menos de 3 segundos de acesso
- **SC-002**: Pelo menos 80% dos visitantes conseguem encontrar forma de contato e usá-la corretamente em primeira tentativa
- **SC-003**: Credencial "Professor Asimo Academy" é visível e clicável para 100% dos layouts/devices
- **SC-005**: Design é avaliado como "impressionante/inovador" por 90%+ de feedback inicial de usuários testadores
- **SC-006**: Performance: site carrega em menos de 2 segundos em conexão 3G simulada
- **SC-007**: Todos os links sociais funcionam sem erros (0 broken links)

## Clarifications

### Session 2026-04-20 (round 2)

- Q: SC-004 mede "mensagens qualificadas de contato" — mas não há formulário. Como substituir? → A: Remover SC-004; métricas de volume dependem de SEO/tráfego, não da qualidade da página
- Q: Dark mode único ou com alternância? → A: Respeitar `prefers-color-scheme` como padrão + toggle manual dark/light no header
- Q: Espectro do monocromático — apenas preto/branco ou inclui cinzas? → A: Escala completa de cinzas (gray-50 a gray-950) + preto/branco; estética moderna com tipografia bold e espaçamento generoso
- Q: WCAG AA genérico ou critérios enumerados na spec? → A: Enumerar critérios práticos — contraste ≥4.5:1 em ambos os modos, alt text, aria-labels, foco visível, navegação por teclado, touch targets ≥44px
- Q: Comportamento visual durante carregamento da página? → A: Skeleton screens na grade de projetos; hero e texto above-the-fold carregam imediatamente

### Session 2026-04-20

- Q: Como as mensagens de contato devem ser armazenadas e gerenciadas? → A: Usar cal.com para agendar calls direto na agenda de Vitor - sem armazenamento de contato no site
- Q: Que nível de observabilidade e analytics implementar? → A: Google Analytics básico + Clarity da Microsoft para error tracking
- Q: Qual é a direção visual/estilo do design? → A: Dark monocromático (preto e branco) + animações smooth + sem cores (sem roxo)
- Q: Qual nível de acessibilidade (WCAG) atender? → A: WCAG 2.1 Level AA (padrão recomendado)
- Q: Como integrar cal.com no site - embed vs link externo? → A: Link/botão que abre cal.com em nova aba

## Assumptions

- Vitor tem 4-5 projetos de automação relevantes para showcasar
- A Asimo Academy é uma instituição registrada com web presence pública
- Instagram e redes sociais de Vitor estão ativas e públicas
- Mobile é prioridade (muitos recrutadores acessam via celular)
- Design monocromático em preto e branco com dark e light mode — padrão via `prefers-color-scheme`, alternável via toggle no header
- Site não necessita autenticação de usuários (é público para demonstração)
- Cal.com está integrado com calendário de Vitor e acessível via URL pública
- Contato via cal.com é a forma primária (schedule a call), sem formulário de email tradicional
