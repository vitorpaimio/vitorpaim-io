# Data Model: Portfólio de Autoridade

**Date**: 2026-04-20 | **Phase**: 1 - Design | **File Format**: TypeScript + JSON

---

## Overview

O site armazena dados em JSON estático (sem database). Dois datasets principais: Projetos do Portfólio e Links de Redes Sociais. Dados são carregados em build time e servidos como assets estáticos.

---

## Entity: Project

**Purpose**: Representar um projeto individual do portfólio de automação.

**File Location**: `src/data/projects.json`

### Fields

| Field | Type | Required | Validation | Example |
|-------|------|----------|-----------|---------|
| `id` | `string` | ✓ | UUID ou slug único | `"rpa-workflow-2024"` |
| `title` | `string` | ✓ | 3-100 caracteres | `"RPA Workflow Automation"` |
| `description` | `string` | ✓ | 20-500 caracteres, descreve impacto/desafios | `"Automei processo de entrada de dados..."` |
| `technologies` | `string[]` | ✓ | Array de 1-5 techs; valores conhecidos (Python, RPA, Selenium, etc.) | `["Python", "UiPath", "SQL"]` |
| `result` | `string` | ✓ | Métrica de impacto, 10-200 caracteres | `"Reduziu tempo de 8h para 2h diárias"` |
| `imageUrl` | `string` | ✓ | URL ou path relativo a /public/images/projects/ | `"/images/projects/rpa-workflow.png"` |
| `repositoryUrl` | `string` | ✗ | URL HTTP(S) ou null; validar formato | `"https://github.com/vitorpaim/rpa-workflow"` |
| `year` | `number` | ✓ | 2020-2026 | `2024` |

### TypeScript Definition

```typescript
// src/types/project.ts

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  result: string;
  imageUrl: string;
  repositoryUrl?: string;
  year: number;
}

export type ProjectInput = Omit<Project, 'id'> & { id?: string };
```

### Validation Rules

1. **id**: Deve ser único dentro do array; allowed pattern: `[a-z0-9-]` (kebab-case)
2. **title/description**: Não pode ser vazio; trim whitespace
3. **technologies**: Mínimo 1, máximo 5; valores conhecidos ou custom strings
4. **result**: Deve incluir métrica ou número (ex: "reduziu 50%", "economizou R$100k")
5. **imageUrl**: Arquivo deve existir em `/public/images/projects/` ou URL deve ser válida (200 OK)
6. **repositoryUrl**: Se fornecido, deve ser URL HTTPS válida com host github.com, gitlab.com, ou bitbucket.org
7. **year**: Número inteiro entre 2020 e current year + 1

### Example Data

```json
{
  "id": "rpa-document-processing",
  "title": "RPA Document Processing System",
  "description": "Sistema automatizado para processamento de documentos fiscais em lote. Integrada com OCR para extração de dados e validação automática antes de armazenamento.",
  "technologies": ["Python", "RPA", "OpenCV", "FastAPI"],
  "result": "Processou 10,000+ documentos/mês automaticamente; reduziu erro manual de 15% para <1%",
  "imageUrl": "/images/projects/rpa-document-processing.png",
  "repositoryUrl": "https://github.com/vitorpaim/rpa-document-processing",
  "year": 2023
}
```

---

## Entity: SocialLink

**Purpose**: Representar um link para rede social ou perfil externo.

**File Location**: `src/data/social-links.json`

### Fields

| Field | Type | Required | Validation | Example |
|-------|------|----------|-----------|---------|
| `id` | `string` | ✓ | Unique identifier (lowercase platform name) | `"instagram"` |
| `platform` | `string` | ✓ | Enum: "Instagram", "LinkedIn", "GitHub", "Twitter", "YouTube" | `"Instagram"` |
| `url` | `string` | ✓ | URL HTTP(S) válida | `"https://instagram.com/vitorpaim"` |
| `icon` | `string` | ✓ | Nome do ícone (Lucide/Heroicons standard) | `"instagram"` |
| `label` | `string` | ✓ | Texto para accessibility (screen readers) | `"Follow on Instagram"` |

### TypeScript Definition

```typescript
// src/types/social.ts

export type SocialPlatform = 'Instagram' | 'LinkedIn' | 'GitHub' | 'Twitter' | 'YouTube';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
  icon: string;
  label: string;
}
```

### Validation Rules

1. **id**: Deve ser lowercase unique; pattern: `[a-z]`
2. **platform**: Deve ser um dos valores enum acima
3. **url**: URL válida HTTPS; deve resolver (200 OK); deve conter handle correto (ex: instagram.com/vitorpaim)
4. **icon**: Deve corresponder a ícone disponível em Lucide Icons ou Heroicons
5. **label**: Descrição clara para screen readers; padrão: "Follow/Visit on {Platform}"

### Example Data

```json
[
  {
    "id": "instagram",
    "platform": "Instagram",
    "url": "https://instagram.com/vitorpaim",
    "icon": "instagram",
    "label": "Follow Vitor on Instagram"
  },
  {
    "id": "linkedin",
    "platform": "LinkedIn",
    "url": "https://linkedin.com/in/vitorpaim",
    "icon": "linkedin",
    "label": "Connect with Vitor on LinkedIn"
  },
  {
    "id": "github",
    "platform": "GitHub",
    "url": "https://github.com/vitorpaim",
    "icon": "github",
    "label": "View Vitor's GitHub projects"
  }
]
```

---

## Entity: ContactInfo

**Purpose**: Informações centralizadas de contato (cal.com + email backup).

**File Location**: `src/data/contact-info.ts` (TypeScript constant)

### Fields

| Field | Type | Required | Validation | Example |
|-------|------|----------|-----------|---------|
| `calComUrl` | `string` | ✓ | URL válida para cal.com | `"https://cal.com/vitorpaim"` |
| `email` | `string` | ✗ | Valid email format (RFC 5322 basic) | `"vitor@example.com"` |
| `callToAction` | `string` | ✓ | Texto do botão | `"Schedule a Call"` |

### TypeScript Definition

```typescript
// src/data/contact-info.ts

export const CONTACT_INFO = {
  calComUrl: 'https://cal.com/vitorpaim',
  email: 'vitor.paim@asimov.academy',
  callToAction: 'Schedule a Call'
} as const;
```

### Example

```typescript
// Usado em Contact.tsx
<a 
  href={CONTACT_INFO.calComUrl}
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => trackScheduleClick()}
  className="px-8 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-100"
>
  {CONTACT_INFO.callToAction}
</a>
```

---

## Lifecycle & State Transitions

### Project Lifecycle

```
NEW (não publicado)
  ↓
PUBLISHED (visible no portfólio)
  ↓
ARCHIVED (removido do array ou marked as hidden)
```

**Current Implementation**: Todos os projetos em `projects.json` são publicados. Para arquivar, remover do array e mover para `projects.archived.json` se histórico importa.

### SocialLink Lifecycle

```
ACTIVE (clicável, URL válida)
  ↓
INACTIVE (URL quebrado, marcado como não-clicável)
```

**Current Implementation**: Links ativos em `social-links.json`. Se link quebra, removê-lo ou marcar campo `disabled: boolean` (adicionar se necessário).

---

## Data Relationships

```
Portfolio Page
├── Hero (estático, sem dados)
├── About (estático + CONTACT_INFO.email)
├── Portfolio Section
│   └── ProjectCard[] (carregado de projects.json)
│       └── Each card mostra: title, description, technologies[], result, image, link
└── Contact Section
    ├── Cal.com Button (CONTACT_INFO.calComUrl)
    └── SocialLinks[] (carregado de social-links.json)
        └── Each link abre em nova aba
```

---

## Data Loading & Caching

### Build Time (Static Generation)

```typescript
// src/lib/data-loader.ts

import projects from '../data/projects.json';
import socialLinks from '../data/social-links.json';

export function getProjects(): Project[] {
  // Cached at build time; loaded as static asset at runtime
  return projects;
}

export function getSocialLinks(): SocialLink[] {
  return socialLinks;
}
```

### Runtime (Client/Server)

- Dados importados como módulos estáticos (nenhuma fetch em runtime)
- Next.js SSG garante dados servidos como assets estáticos (cache-friendly)
- Se futuramente decidir sincronizar do CMS: adicionar ISR (Incremental Static Regeneration)

---

## Validation & Constraints

### Data Validation (Type-Safe)

```typescript
// src/lib/validators.ts

export function validateProject(data: any): Project {
  if (!data.id || typeof data.id !== 'string') {
    throw new Error('Project must have unique id string');
  }
  if (!data.title || data.title.length < 3 || data.title.length > 100) {
    throw new Error('Title must be 3-100 characters');
  }
  // ... more validations
  return data as Project;
}

// Usado em build time ou runtime
const validProjects = projects.map(validateProject);
```

### Type Safety

- TypeScript `strict: true` garante type checking em compile time
- Runtime validation via Zod (opcional, para validação extra)

---

## Example JSON Files

### `src/data/projects.json`

```json
[
  {
    "id": "rpa-document-processing",
    "title": "RPA Document Processing System",
    "description": "Automação de processamento de documentos fiscais em lote com OCR e validação.",
    "technologies": ["Python", "RPA", "OpenCV", "FastAPI"],
    "result": "Processou 10,000+ documentos/mês; reduziu erro manual de 15% para <1%",
    "imageUrl": "/images/projects/doc-processing.png",
    "repositoryUrl": "https://github.com/vitorpaim/rpa-document-processing",
    "year": 2023
  },
  {
    "id": "web-scraping-pipeline",
    "title": "Web Scraping & Data Pipeline",
    "description": "Pipeline automatizado para coletar e processar dados de múltiplas fontes web.",
    "technologies": ["Python", "Selenium", "Apache Airflow", "PostgreSQL"],
    "result": "Coletou 1M+ registros diários; latência <5 minutos",
    "imageUrl": "/images/projects/web-scraping.png",
    "repositoryUrl": "https://github.com/vitorpaim/web-scraping-pipeline",
    "year": 2024
  }
]
```

### `src/data/social-links.json`

```json
[
  {
    "id": "instagram",
    "platform": "Instagram",
    "url": "https://instagram.com/vitorpaim",
    "icon": "instagram",
    "label": "Follow Vitor on Instagram"
  },
  {
    "id": "linkedin",
    "platform": "LinkedIn",
    "url": "https://linkedin.com/in/vitorpaim",
    "icon": "linkedin",
    "label": "Connect with Vitor on LinkedIn"
  }
]
```

---

## Summary

✅ **Entities**: Project, SocialLink, ContactInfo  
✅ **Storage**: JSON estático (sem database)  
✅ **Validation**: TypeScript + runtime checks  
✅ **Loading**: Build-time static generation (SSG)  
✅ **Relationships**: Portfolio → Projects + SocialLinks  

**Ready for implementation**.
