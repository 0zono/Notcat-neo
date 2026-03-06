# 📁 Estrutura do Projeto - NotCat.sys

## 🎯 Visão Geral

Projeto reorganizado com separação clara de responsabilidades e estrutura modular.

```
notcat-refactored/
│
├── 📄 Documentação
│   ├── README.md              # Documentação principal
│   ├── ARCHITECTURE.md        # Arquitetura e decisões técnicas
│   ├── DEPLOY.md             # Guia de deploy
│   ├── CONTRIBUTING.md       # Guia de contribuição
│   └── PROJECT_STRUCTURE.md  # Este arquivo
│
├── ⚙️ Configuração
│   ├── package.json          # Dependências e scripts
│   ├── package-lock.json     # Lock de dependências
│   ├── tsconfig.json         # Configuração TypeScript
│   ├── vite.config.ts        # Configuração Vite
│   ├── .env.example          # Exemplo de variáveis de ambiente
│   └── .gitignore           # Arquivos ignorados pelo Git
│
├── 📦 src/
│   │
│   ├── 🧩 components/        # Componentes React (a implementar)
│   │   ├── landing/         # Componentes da landing page
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── CaseStudy.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── dashboard/       # Componentes do dashboard
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── MapView.tsx
│   │   │
│   │   └── views/           # Views completas
│   │       ├── ListView.tsx
│   │       ├── DataView.tsx
│   │       ├── SettingsView.tsx
│   │       └── ReportsView.tsx
│   │
│   ├── 🔧 services/         # Integrações com APIs
│   │   ├── geminiService.ts  # ✅ Serviço do Google Gemini
│   │   └── osmService.ts     # ✅ Serviço do OpenStreetMap
│   │
│   ├── 🛠️ utils/            # Utilitários e helpers
│   │   ├── helpers.ts        # ✅ Funções auxiliares
│   │   └── mapIcons.ts       # ✅ Ícones do mapa
│   │
│   ├── ⚙️ config/           # Configurações
│   │   └── constants.ts      # ✅ Constantes da aplicação
│   │
│   ├── 🪝 hooks/            # Custom React Hooks (a implementar)
│   │   ├── useMapData.ts
│   │   ├── useAlerts.ts
│   │   └── useAnalysis.ts
│   │
│   ├── 📝 types.ts          # ✅ Interfaces TypeScript
│   ├── 🚀 App.tsx           # Componente principal (a migrar)
│   └── 🎬 main.tsx          # Entry point (a criar)
│
└── 🌐 public/               # Assets estáticos
    ├── favicon.ico
    └── index.html
```

## ✅ Status da Reorganização

### Concluído
- ✅ Estrutura de pastas criada
- ✅ Documentação completa (README, ARCHITECTURE, DEPLOY, CONTRIBUTING)
- ✅ Configuração de build (package.json, tsconfig, vite.config)
- ✅ Serviços separados (Gemini, OSM)
- ✅ Utilitários organizados (helpers, mapIcons)
- ✅ Constantes centralizadas
- ✅ Tipos TypeScript

### Próximos Passos
- ⏳ Separar App.tsx em componentes menores
- ⏳ Criar componentes da landing page
- ⏳ Criar componentes do dashboard
- ⏳ Implementar custom hooks
- ⏳ Adicionar testes
- ⏳ Configurar CI/CD

## 📊 Métricas do Projeto

### Antes da Refatoração
```
App.tsx: ~1600 linhas
Componentes: 1 arquivo monolítico
Serviços: Código misturado
```

### Depois da Refatoração (Planejado)
```
Componentes: ~15-20 arquivos
Média: ~50-150 linhas por arquivo
Serviços: 2 arquivos separados
Utils: 2 arquivos organizados
```

## 🎨 Convenções de Nomenclatura

### Arquivos
- **Componentes React**: `PascalCase.tsx` (ex: `MapView.tsx`)
- **Hooks**: `camelCase.ts` (ex: `useMapData.ts`)
- **Serviços**: `camelCase.ts` (ex: `geminiService.ts`)
- **Utilitários**: `camelCase.ts` (ex: `helpers.ts`)
- **Tipos**: `camelCase.ts` ou `types.ts`

### Código
- **Componentes**: `PascalCase` (ex: `UserCard`)
- **Funções**: `camelCase` (ex: `fetchUserData`)
- **Constantes**: `UPPER_SNAKE_CASE` (ex: `API_URL`)
- **Interfaces**: `PascalCase` (ex: `UserProfile`)
- **Hooks**: `camelCase` com prefixo `use` (ex: `useAuth`)

## 🔄 Fluxo de Desenvolvimento

```
1. Criar feature branch
   ↓
2. Implementar código em arquivos apropriados
   ↓
3. Adicionar testes (quando implementados)
   ↓
4. Atualizar documentação
   ↓
5. Commit com mensagem convencional
   ↓
6. Push e abrir PR
   ↓
7. Code review
   ↓
8. Merge para main
```

## 📦 Dependências por Camada

### Camada de UI (components/)
```typescript
import React from 'react';
import { MapContainer } from 'react-leaflet';
import { Droplets } from 'lucide-react';
```

### Camada de Lógica (hooks/)
```typescript
import { useState, useEffect } from 'react';
import { fetchResidentialData } from '../services/osmService';
```

### Camada de Serviços (services/)
```typescript
import { GoogleGenerativeAI } from '@google/genai';
import { API_CONFIG } from '../config/constants';
```

### Camada de Utils (utils/)
```typescript
import L from 'leaflet';
import { FIRST_NAMES } from '../config/constants';
```

## 🎯 Mapeamento de Responsabilidades

| Camada | Responsabilidade | Depende de |
|--------|------------------|------------|
| `components/` | Renderização UI | `hooks/`, `utils/` |
| `hooks/` | Lógica de estado | `services/`, `utils/` |
| `services/` | Integração APIs | `config/`, `types` |
| `utils/` | Funções auxiliares | `config/` |
| `config/` | Configurações | Nada |

## 🔍 Onde Encontrar o Que?

### Preciso adicionar...

| O que | Onde criar | Exemplo |
|-------|-----------|---------|
| Novo componente visual | `src/components/` | `AlertCard.tsx` |
| Nova tela/view | `src/components/views/` | `AnalyticsView.tsx` |
| Lógica de estado reutilizável | `src/hooks/` | `useFilters.ts` |
| Integração com API | `src/services/` | `cepService.ts` |
| Função utilitária | `src/utils/helpers.ts` | `formatPhone()` |
| Ícone customizado | `src/utils/mapIcons.ts` | `waterTowerIcon` |
| Constante global | `src/config/constants.ts` | `MAX_ZOOM` |
| Interface TypeScript | `src/types.ts` | `interface User` |

## 📚 Imports Padrão

### Componente típico
```typescript
// components/AlertCard.tsx
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { InspectionAlert } from '../types';
import { formatDate } from '../utils/helpers';

interface AlertCardProps {
  alert: InspectionAlert;
  onResolve: (id: string) => void;
}

export const AlertCard: React.FC<AlertCardProps> = ({ alert, onResolve }) => {
  // Implementation
};
```

### Hook típico
```typescript
// hooks/useAlerts.ts
import { useState, useEffect } from 'react';
import { InspectionAlert } from '../types';
import { analyzeIrregularities } from '../services/geminiService';

export const useAlerts = () => {
  const [alerts, setAlerts] = useState<InspectionAlert[]>([]);
  // Implementation
  return { alerts, addAlert, removeAlert };
};
```

### Serviço típico
```typescript
// services/apiService.ts
import { API_CONFIG } from '../config/constants';
import { DataResponse } from '../types';

export const fetchData = async (): Promise<DataResponse> => {
  // Implementation
};
```

## 🚀 Comandos Úteis

```bash
# Desenvolvimento
npm run dev                    # Inicia dev server
npm run build                  # Build para produção
npm run preview               # Preview da build

# Linting (quando implementado)
npm run lint                  # Verifica código
npm run lint:fix              # Corrige automaticamente

# Testes (quando implementado)
npm test                      # Roda testes
npm run test:watch            # Testes em watch mode
npm run test:coverage         # Coverage report
```

## 📈 Roadmap de Refatoração

### Fase 1: Base (Concluída ✅)
- [x] Estrutura de pastas
- [x] Documentação
- [x] Configuração
- [x] Serviços separados
- [x] Utilitários organizados

### Fase 2: Componentização (Próxima)
- [ ] Separar App.tsx
- [ ] Criar componentes da landing
- [ ] Criar componentes do dashboard
- [ ] Criar views separadas

### Fase 3: Otimização
- [ ] Implementar custom hooks
- [ ] Adicionar lazy loading
- [ ] Implementar code splitting
- [ ] Otimizar bundle size

### Fase 4: Qualidade
- [ ] Adicionar testes unitários
- [ ] Adicionar testes de integração
- [ ] Setup CI/CD
- [ ] Performance monitoring

## 📞 Dúvidas?

Consulte:
1. [README.md](./README.md) - Visão geral
2. [ARCHITECTURE.md](./ARCHITECTURE.md) - Arquitetura
3. [CONTRIBUTING.md](./CONTRIBUTING.md) - Como contribuir

---

**Última atualização**: 2025-03-06
