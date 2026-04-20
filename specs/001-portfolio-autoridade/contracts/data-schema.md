# Data Schema Contracts: Portfólio de Autoridade

**Purpose**: Define the exact shape and validation rules for all data structures in the application.

---

## Overview

This site uses JSON-based data (static, no database). This document defines:
1. Data structure (JSON schema)
2. Validation rules
3. Usage examples
4. Integration points

---

## Project Schema

**File**: `src/data/projects.json`

### JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Project Array",
  "type": "array",
  "items": {
    "type": "object",
    "required": ["id", "title", "description", "technologies", "result", "imageUrl", "year"],
    "properties": {
      "id": {
        "type": "string",
        "pattern": "^[a-z0-9-]+$",
        "minLength": 3,
        "maxLength": 50,
        "description": "Unique kebab-case identifier"
      },
      "title": {
        "type": "string",
        "minLength": 3,
        "maxLength": 100,
        "description": "Project title"
      },
      "description": {
        "type": "string",
        "minLength": 20,
        "maxLength": 500,
        "description": "Detailed description of project and its impact"
      },
      "technologies": {
        "type": "array",
        "minItems": 1,
        "maxItems": 5,
        "items": {
          "type": "string",
          "minLength": 2,
          "maxLength": 50
        },
        "description": "Tech stack used in project"
      },
      "result": {
        "type": "string",
        "minLength": 10,
        "maxLength": 200,
        "description": "Key result or impact metric (must include number or percentage)"
      },
      "imageUrl": {
        "type": "string",
        "pattern": "^/(images/projects/[a-z0-9-]+\\.(png|jpg|jpeg|webp))$",
        "description": "Path to project image in /public/images/projects/"
      },
      "repositoryUrl": {
        "type": ["string", "null"],
        "format": "uri",
        "pattern": "^https://(github\\.com|gitlab\\.com|bitbucket\\.org)/",
        "description": "Optional link to source code repository"
      },
      "year": {
        "type": "integer",
        "minimum": 2020,
        "maximum": 2027,
        "description": "Year project was completed"
      }
    }
  }
}
```

### Example

```json
[
  {
    "id": "rpa-workflow-automation",
    "title": "RPA Workflow Automation",
    "description": "Automated repetitive data entry and processing tasks for a logistics company using Python and UiPath. Integrated with existing ERP system for real-time updates.",
    "technologies": ["Python", "UiPath", "SQL", "REST API"],
    "result": "Reduced manual data entry from 40 hours/week to 4 hours/week (90% automation)",
    "imageUrl": "/images/projects/rpa-workflow.png",
    "repositoryUrl": "https://github.com/vitorpaim/rpa-workflow-automation",
    "year": 2023
  }
]
```

---

## SocialLink Schema

**File**: `src/data/social-links.json`

### JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Social Links Array",
  "type": "array",
  "items": {
    "type": "object",
    "required": ["id", "platform", "url", "icon", "label"],
    "properties": {
      "id": {
        "type": "string",
        "pattern": "^[a-z]+$",
        "minLength": 3,
        "maxLength": 20,
        "description": "Unique lowercase identifier"
      },
      "platform": {
        "type": "string",
        "enum": ["Instagram", "LinkedIn", "GitHub", "Twitter", "YouTube"],
        "description": "Social media platform"
      },
      "url": {
        "type": "string",
        "format": "uri",
        "pattern": "^https://",
        "description": "HTTPS URL to social profile or channel"
      },
      "icon": {
        "type": "string",
        "enum": ["instagram", "linkedin", "github", "twitter", "youtube"],
        "description": "Icon identifier (must match platform, lowercase)"
      },
      "label": {
        "type": "string",
        "minLength": 5,
        "maxLength": 100,
        "description": "Accessibility label for screen readers"
      }
    }
  }
}
```

### Example

```json
[
  {
    "id": "instagram",
    "platform": "Instagram",
    "url": "https://instagram.com/vitorpaim",
    "icon": "instagram",
    "label": "Follow Vitor on Instagram for automation tips"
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
    "label": "View Vitor's open source projects on GitHub"
  }
]
```

---

## ContactInfo Schema

**File**: `src/data/contact-info.ts`

### TypeScript Schema

```typescript
// Must be exported as constant, typed as const
export const CONTACT_INFO = {
  calComUrl: string;      // HTTPS URL to cal.com public calendar
  email: string;          // Valid email (RFC 5322 basic)
  callToAction: string;   // Button text, max 50 chars
} as const;
```

### Example

```typescript
export const CONTACT_INFO = {
  calComUrl: 'https://cal.com/vitorpaim',
  email: 'vitor.paim@asimov.academy',
  callToAction: 'Schedule a Call'
} as const;
```

---

## Analytics Events Schema

**Events tracked via Google Analytics 4**

### Event: `schedule_call`

```typescript
gtag.event('schedule_call', {
  button_location: string;  // 'hero' | 'contact_section' | 'footer'
  method: string;           // 'cal_com_click'
  timestamp: string;        // ISO 8601 datetime
});
```

### Event: `social_link_click`

```typescript
gtag.event('social_link_click', {
  platform: string;         // 'Instagram' | 'LinkedIn' | 'GitHub' | 'Twitter' | 'YouTube'
  location: string;         // 'footer' | 'sidebar' | 'about_section'
  timestamp: string;        // ISO 8601 datetime
});
```

### Event: `project_view`

```typescript
gtag.event('view_item', {
  items: [{
    item_id: string;        // Project ID
    item_name: string;      // Project title
    item_category: string;  // 'portfolio'
  }],
  timestamp: string;        // ISO 8601 datetime
});
```

---

## Type Definitions

### TypeScript Interfaces

```typescript
// src/types/index.ts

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

export interface SocialLink {
  id: string;
  platform: 'Instagram' | 'LinkedIn' | 'GitHub' | 'Twitter' | 'YouTube';
  url: string;
  icon: string;
  label: string;
}

export interface ContactInfo {
  readonly calComUrl: string;
  readonly email: string;
  readonly callToAction: string;
}

export interface AnalyticsEvent {
  eventName: string;
  eventData: Record<string, any>;
  timestamp: string;
}
```

---

## Validation Rules (Implementation)

### TypeScript Validation Functions

```typescript
// src/lib/validators.ts

import { Project, SocialLink } from '@/types';

export function validateProject(data: any): Project {
  const errors: string[] = [];

  // id validation
  if (!data.id || !/^[a-z0-9-]+$/.test(data.id)) {
    errors.push('Invalid id: must be kebab-case');
  }

  // title validation
  if (!data.title || data.title.length < 3 || data.title.length > 100) {
    errors.push('Invalid title: must be 3-100 characters');
  }

  // description validation
  if (!data.description || data.description.length < 20) {
    errors.push('Invalid description: must be at least 20 characters');
  }

  // technologies validation
  if (!Array.isArray(data.technologies) || data.technologies.length === 0) {
    errors.push('Invalid technologies: must be non-empty array');
  }

  // result validation
  if (!data.result || !/\d+(%|\w+)?/.test(data.result)) {
    errors.push('Invalid result: must include metric or percentage');
  }

  // imageUrl validation
  if (!data.imageUrl || !/^\/images\/projects\//.test(data.imageUrl)) {
    errors.push('Invalid imageUrl: must start with /images/projects/');
  }

  // year validation
  if (!Number.isInteger(data.year) || data.year < 2020 || data.year > 2027) {
    errors.push('Invalid year: must be between 2020 and 2027');
  }

  if (errors.length > 0) {
    throw new Error(`Project validation failed:\n${errors.join('\n')}`);
  }

  return data as Project;
}

export function validateSocialLink(data: any): SocialLink {
  const validPlatforms = ['Instagram', 'LinkedIn', 'GitHub', 'Twitter', 'YouTube'];
  const errors: string[] = [];

  if (!validPlatforms.includes(data.platform)) {
    errors.push(`Invalid platform: must be one of ${validPlatforms.join(', ')}`);
  }

  if (!data.url || !/^https:\/\//.test(data.url)) {
    errors.push('Invalid url: must be HTTPS URL');
  }

  if (!data.label || data.label.length < 5) {
    errors.push('Invalid label: must be at least 5 characters');
  }

  if (errors.length > 0) {
    throw new Error(`SocialLink validation failed:\n${errors.join('\n')}`);
  }

  return data as SocialLink;
}
```

---

## Usage Examples

### In Component: Rendering Projects

```typescript
// src/components/Portfolio.tsx
import { Project } from '@/types';
import projects from '@/data/projects.json';

export function Portfolio() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {projects.map((project: Project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
```

### In Component: Rendering Social Links

```typescript
// src/components/SocialLinks.tsx
import { SocialLink } from '@/types';
import socialLinks from '@/data/social-links.json';

export function SocialLinks() {
  return (
    <div className="flex gap-4">
      {socialLinks.map((link: SocialLink) => (
        <a
          key={link.id}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="text-white hover:text-gray-300"
        >
          <Icon name={link.icon} />
        </a>
      ))}
    </div>
  );
}
```

### Validation in Build Time

```typescript
// src/lib/data-loader.ts
import projects from '@/data/projects.json';
import socialLinks from '@/data/social-links.json';
import { validateProject, validateSocialLink } from '@/lib/validators';

// Validate at build time
export function getValidProjects() {
  return projects.map(validateProject);
}

export function getValidSocialLinks() {
  return socialLinks.map(validateSocialLink);
}
```

---

## Summary

✅ **Projects**: Array of 5 projects with strict validation  
✅ **Social Links**: Enum-based platforms with URL validation  
✅ **Contact Info**: Readonly constant with cal.com + email  
✅ **Analytics**: Event schema for GA4 tracking  
✅ **Types**: Full TypeScript definitions  
✅ **Validators**: Runtime + build-time validation  

**Status**: Ready for implementation
