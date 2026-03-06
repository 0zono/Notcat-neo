# 🤝 Guia de Contribuição - NotCat.sys

Obrigado por considerar contribuir para o NotCat.sys! Este documento fornece diretrizes para contribuir com o projeto.

## 📋 Código de Conduta

- Seja respeitoso e inclusivo
- Aceite feedback construtivo
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

## 🚀 Como Começar

### 1. Fork e Clone

```bash
# Fork o repositório no GitHub, depois:
git clone https://github.com/seu-usuario/notcat.git
cd notcat
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure o Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env.local

# Adicione sua chave Gemini (opcional)
# VITE_GEMINI_API_KEY=your_key_here
```

### 4. Rode o Projeto

```bash
npm run dev
```

## 🌿 Workflow de Branches

### Branch Principal
- `main` - Código em produção, sempre estável

### Branches de Feature
```bash
# Crie uma branch a partir da main
git checkout -b feature/nome-da-feature

# Exemplos de nomes de branches:
# feature/add-export-pdf
# fix/map-rendering-bug
# docs/update-readme
# refactor/optimize-alerts
```

### Padrão de Commits

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Features
git commit -m "feat: adicionar exportação de relatórios em PDF"

# Fixes
git commit -m "fix: corrigir renderização de polígonos no mapa"

# Documentação
git commit -m "docs: atualizar guia de instalação"

# Refatoração
git commit -m "refactor: otimizar carregamento de marcadores"

# Testes
git commit -m "test: adicionar testes para osmService"

# Chores
git commit -m "chore: atualizar dependências"
```

## 🔍 Padrões de Código

### TypeScript

```typescript
// ✅ BOM - Tipos explícitos
interface UserData {
  id: string;
  name: string;
  email: string;
}

const fetchUser = async (id: string): Promise<UserData> => {
  // ...
}

// ❌ EVITAR - Tipos implícitos ou any
const fetchUser = async (id) => {
  // ...
}
```

### React Components

```typescript
// ✅ BOM - Functional component com tipos
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'primary' 
}) => {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
};

// ❌ EVITAR - Componentes sem tipos
export const Button = ({ label, onClick }) => {
  // ...
}
```

### Nomenclatura

```typescript
// ✅ BOM
const userList = []; // camelCase para variáveis
const MAX_RETRY = 3; // UPPER_CASE para constantes
const fetchUserData = () => {}; // camelCase para funções
interface UserProfile {} // PascalCase para interfaces

// Components
const UserCard: React.FC = () => {} // PascalCase para componentes

// Services
export const osmService = {} // camelCase para módulos
```

### Organização de Imports

```typescript
// 1. React e bibliotecas externas
import React, { useState, useEffect } from 'react';
import { MapContainer } from 'react-leaflet';

// 2. Imports internos (utils, services, etc)
import { generateId } from '../utils/helpers';
import { fetchResidentialData } from '../services/osmService';

// 3. Tipos
import { Building, Alert } from '../types';

// 4. Estilos (se houver)
import './styles.css';
```

## 📝 Adicionando Features

### 1. Planeje a Feature

- Descreva o problema que resolve
- Liste as mudanças necessárias
- Identifique possíveis breaking changes

### 2. Implemente

```bash
# Crie a branch
git checkout -b feature/minha-feature

# Faça suas alterações
# Adicione testes (quando implementados)
# Atualize documentação se necessário

# Commit
git commit -m "feat: adicionar [descrição]"
```

### 3. Teste Localmente

```bash
# Build sem erros
npm run build

# Preview da build
npm run preview

# Teste em diferentes navegadores
```

### 4. Abra um Pull Request

- Título claro e descritivo
- Descrição detalhada das mudanças
- Screenshots (se aplicável)
- Mencione issues relacionadas

## 🐛 Reportando Bugs

### Template de Issue

```markdown
## Descrição
[Descrição clara do bug]

## Passos para Reproduzir
1. Vá para '...'
2. Clique em '...'
3. Veja o erro

## Comportamento Esperado
[O que deveria acontecer]

## Comportamento Atual
[O que está acontecendo]

## Screenshots
[Se aplicável]

## Ambiente
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Versão: [e.g. 1.0.0]

## Informações Adicionais
[Contexto adicional]
```

## ✨ Sugerindo Melhorias

### Template de Feature Request

```markdown
## Problema
[Qual problema esta feature resolve?]

## Solução Proposta
[Como você resolveria?]

## Alternativas Consideradas
[Outras opções que você pensou]

## Contexto Adicional
[Qualquer outra informação relevante]
```

## 🧪 Testes (Quando Implementados)

```bash
# Rodar todos os testes
npm test

# Testes com coverage
npm run test:coverage

# Testes em watch mode
npm run test:watch
```

### Escrevendo Testes

```typescript
import { describe, it, expect } from 'vitest';
import { generateBrazilianName } from './helpers';

describe('generateBrazilianName', () => {
  it('should return a valid name', () => {
    const name = generateBrazilianName();
    expect(name).toBeTruthy();
    expect(name.split(' ')).toHaveLength(2);
  });
});
```

## 📚 Documentação

### Quando Atualizar Docs

- Adicionar nova feature → Atualizar README.md
- Mudar arquitetura → Atualizar ARCHITECTURE.md
- Alterar deploy → Atualizar DEPLOY.md
- Adicionar código complexo → Adicionar comentários

### Formato de Comentários

```typescript
/**
 * Calcula a distância entre duas coordenadas geográficas
 * usando a fórmula de Haversine
 * 
 * @param lat1 - Latitude do primeiro ponto
 * @param lng1 - Longitude do primeiro ponto
 * @param lat2 - Latitude do segundo ponto
 * @param lng2 - Longitude do segundo ponto
 * @returns Distância em quilômetros
 * 
 * @example
 * const distance = calculateDistance(-15.59, -56.09, -15.60, -56.10);
 * console.log(distance); // ~1.5km
 */
export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  // Implementation
}
```

## 🔄 Pull Request Process

### Checklist do PR

- [ ] Código segue os padrões estabelecidos
- [ ] Testes passam (quando implementados)
- [ ] Build funciona sem warnings
- [ ] Documentação atualizada
- [ ] Commits seguem padrão conventional
- [ ] Branch está atualizada com main
- [ ] Self-review feito

### Review Process

1. Pelo menos 1 aprovação necessária
2. CI/CD deve passar
3. Sem conflitos com main
4. Documentação revisada

## 🎨 UI/UX Guidelines

### Design System

```typescript
// Cores
const colors = {
  primary: '#2563eb',    // Blue
  secondary: '#06b6d4',  // Cyan
  danger: '#dc2626',     // Red
  warning: '#eab308',    // Yellow
  success: '#16a34a',    // Green
};

// Espaçamento (Tailwind)
// p-2 = 0.5rem, p-4 = 1rem, p-6 = 1.5rem, p-8 = 2rem

// Bordas arredondadas
// rounded = 0.25rem
// rounded-lg = 0.5rem
// rounded-xl = 0.75rem
// rounded-2xl = 1rem
```

### Responsividade

```typescript
// Use Tailwind responsive classes
<div className="
  w-full 
  md:w-1/2 
  lg:w-1/3
  p-4 
  md:p-6 
  lg:p-8
">
  {/* Content */}
</div>
```

## 🚫 O Que NÃO Fazer

- ❌ Commitar `node_modules/`
- ❌ Commitar `.env.local` ou API keys
- ❌ Fazer commits direto na `main`
- ❌ PRs gigantes (>500 linhas)
- ❌ Código sem tipos TypeScript
- ❌ Usar `any` sem justificativa
- ❌ Console.logs em produção
- ❌ Ignorar warnings do linter

## 📞 Precisa de Ajuda?

- 💬 Abra uma Discussion no GitHub
- 📧 Email: dev@notcat.sys
- 📝 Consulte a documentação

## 🏆 Reconhecimento

Contribuidores serão listados no README.md e terão créditos nos releases.

---

**Obrigado por contribuir! 🚀**
