# Constituição vitorpaim.io

## Princípios Fundamentais

### I. Testes em Primeiro Lugar (Test-First)

Todos os desenvolvimentos devem seguir a abordagem Test-Driven Development (TDD). Testes devem ser escritos antes da implementação; o código deve passar nos testes escritos; refatoração acontece após aprovação dos testes. A cobertura de testes é obrigatória para novas funcionalidades e mudanças em código existente.

### II. Componentes Bem Definidos

Todo código deve ser estruturado em componentes independentes, reutilizáveis e autoexplicativos. Componentes devem ter responsabilidades claras e bem delimitadas. Interfaces devem ser explícitas, documentadas e livres de ambiguidade. Componentes devem ser testáveis isoladamente.

### III. TypeScript Rigoroso

TypeScript deve ser utilizado com configuração `strict: true` em todos os projetos. Nenhuma inferência de `any` é permitida sem justificativa documentada. Tipos devem ser precisos e refletir o contrato real do código. Migração progressiva de código legado deve seguir padrões de tipagem estritos.

### IV. Iteração Rápida

O desenvolvimento deve favorecer ciclos curtos de feedback. Commits frequentes e atômicos devem documentar progressão clara. Pull requests devem ser pequenos e focados para facilitar review. Feedback deve ser incorporado rapidamente; bloqueadores devem ser identificados e resolvidos em tempo real.

### V. APIs Claras e Integração

Toda interface pública (HTTP endpoints, funções exportadas, eventos) deve ter contratos claramente definidos. Documentação de API deve ser legível por humanos e máquinas. Mudanças breaking devem ser evitadas; quando necessárias, devem seguir versionamento semântico. Integração com serviços externos (Gemini API, etc.) deve ser robusta e com tratamento explícito de falhas.

## Diretrizes de Desenvolvimento

### Qualidade de Código

- Simplicidade é preferível a complexidade. Código deve ser claro e compreensível em primeira leitura.
- Reutilização de código é encorajada; abstrações prematuras são evitadas.
- Refatoração é contínua e incremental, nunca adiada.
- Complexidade deve ser justificada e documentada.

### Stack Tecnológico

- Node.js como runtime JavaScript/TypeScript
- TypeScript com strict mode para todo código novo
- Testes com Jest ou framework similar (obrigatório)
- Integração com APIs externas (Gemini API, etc.) com tratamento robusto de erros

## Governança

A constituição é a fonte de verdade para todas as decisões de desenvolvimento neste projeto. Todas as pull requests devem verificar conformidade com os princípios estabelecidos. Alterações à constituição requerem documentação clara da razão, impacto e plano de migração (se aplicável).

Versioning segue semântica: MAJOR para mudanças incompatíveis, MINOR para novos princípios ou expansão material, PATCH para clarificações.

**Versão**: 1.0.0 | **Ratificada**: 2026-04-20 | **Última Alteração**: 2026-04-20
