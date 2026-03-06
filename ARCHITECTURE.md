# Arquitetura do Sistema NotCat.sys

## 📐 Visão Geral da Arquitetura

O NotCat.sys segue uma arquitetura **modular** baseada em React com separação clara de responsabilidades.

```
┌─────────────────────────────────────────────────────────┐
│                    CAMADA DE UI                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Landing    │  │  Dashboard   │  │    Views     │ │
│  │  Components  │  │  Components  │  │  Components  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 CAMADA DE HOOKS                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  useAlerts   │  │  useMap      │  │  useData     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│               CAMADA DE SERVIÇOS                        │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │geminiService │  │  osmService  │                    │
│  └──────────────┘  └──────────────┘                    │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 APIs EXTERNAS                           │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │Google Gemini │  │ OpenStreetMap│                    │
│  └──────────────┘  └──────────────┘                    │
└─────────────────────────────────────────────────────────┘
```

## 🗂️ Organização de Pastas

### `/src/components`
Componentes React organizados por domínio:

- **`landing/`** - Componentes da página inicial
  - `Hero.tsx` - Seção hero
  - `Features.tsx` - Grid de funcionalidades
  - `CaseStudy.tsx` - Estudos de caso
  
- **`dashboard/`** - Componentes do painel principal
  - `Sidebar.tsx` - Barra lateral de navegação
  - `Header.tsx` - Cabeçalho com métricas
  - `MapView.tsx` - Visualização do mapa
  
- **`views/`** - Views completas de cada seção
  - `ListView.tsx` - Lista de alertas
  - `DataView.tsx` - Gestão de dados
  - `SettingsView.tsx` - Configurações
  - `ReportsView.tsx` - Relatórios

### `/src/services`
Integrações com APIs externas:

- **`geminiService.ts`**
  - `initializeGemini()` - Inicializa SDK
  - `analyzeIrregularities()` - Análise com IA
  - `generateMockReport()` - Fallback sem API
  
- **`osmService.ts`**
  - `fetchResidentialData()` - Busca edificações
  - `coordinatesToBBox()` - Conversão de coordenadas

### `/src/utils`
Funções utilitárias reutilizáveis:

- **`helpers.ts`**
  - Geração de nomes brasileiros
  - Formatação de moeda e datas
  - Cálculo de distâncias
  - Debounce e throttle
  
- **`mapIcons.ts`**
  - Definição de ícones do Leaflet
  - Cores e estilos de marcadores

### `/src/config`
Configurações centralizadas:

- **`constants.ts`**
  - Configurações de mapa
  - URLs de APIs
  - Constantes da aplicação

### `/src/hooks`
Custom hooks para lógica reutilizável:

- `useMapData.ts` - Gerenciamento de dados do mapa
- `useAlerts.ts` - Lógica de alertas
- `useAnalysis.ts` - Processamento de análises

## 🔄 Fluxo de Dados

### 1. Carregamento Inicial
```
User → LandingPage → Click "Acessar Sistema" 
     → Dashboard → Load Initial Data
     → Render Map + Alerts
```

### 2. Busca de Dados OSM
```
User → Clicks "Buscar Imóveis"
     → Dashboard.handleLoadBuildings()
     → osmService.fetchResidentialData()
     → API OSM
     → Parse Buildings
     → Update State
     → Re-render Map
```

### 3. Análise com IA
```
User → Clicks "Gerar Nova Análise"
     → Dashboard.runAIAnalysis()
     → geminiService.analyzeIrregularities()
     → Gemini API (ou mock)
     → Parse Report
     → Update State
     → Show Report
```

### 4. Gestão de Alertas
```
User → Clicks "Gerar Ordem de Serviço"
     → handleDispatch(alertId)
     → Update alert.status = 'investigating'
     → Re-render Map with new icon
```

## 🧩 Principais Componentes

### App.tsx
Componente raiz que gerencia:
- Roteamento entre Landing e Dashboard
- Estado global da aplicação

### Dashboard.tsx
Componente principal que contém:
- Estado de alertas, consumidores, edificações
- Lógica de análise e processamento
- Integração com serviços
- Renderização condicional de views

### MapView
Componente de mapa que usa:
- React Leaflet para renderização
- Virtualização de marcadores para performance
- Popups customizados
- Polígonos de áreas de serviço

## 🎨 Sistema de Design

### Paleta de Cores
```css
/* Background */
--slate-950: #020617  /* Fundo principal */
--slate-900: #0f172a  /* Cartões e cards */

/* Accent Colors */
--blue-600: #2563eb   /* Primário */
--cyan-500: #06b6d4   /* Secundário */
--red-600: #dc2626    /* Alertas críticos */
--yellow-500: #eab308 /* Em investigação */
--green-600: #16a34a  /* Sucesso */

/* Text */
--white: #ffffff      /* Texto principal */
--slate-400: #94a3b8  /* Texto secundário */
```

### Tipografia
- **Font Principal**: System UI (Inter, Segoe UI, Roboto)
- **Font Mono**: Monospace para IDs e códigos

### Componentes de UI
- Cards com `rounded-2xl` e sombras sutis
- Botões com estados hover e active
- Ícones de Lucide React
- Gradientes para destaques

## 🚀 Performance

### Otimizações Implementadas

1. **Virtualização de Marcadores**
   - Renderiza apenas marcadores visíveis no viewport
   - Usa `MapBoundsHandler` para detectar limites do mapa

2. **Memoization**
   - `useMemo` para filtros e cálculos pesados
   - `useCallback` para handlers de eventos

3. **Lazy Loading**
   - Componentes carregados sob demanda
   - Imagens com loading="lazy"

4. **Code Splitting**
   - Views separadas em chunks
   - Importação dinâmica de dependências

## 🔒 Segurança

### Práticas de Segurança

1. **Variáveis de Ambiente**
   - API keys nunca commitadas
   - Uso de `.env.local`

2. **Sanitização de Dados**
   - Validação de inputs
   - Escape de HTML em popups

3. **HTTPS Only**
   - Comunicação segura com APIs
   - CSP headers recomendados

## 📦 Dependências Principais

```json
{
  "react": "^19.2.4",
  "react-leaflet": "^5.0.0",
  "leaflet": "^1.9.4",
  "@google/genai": "^1.41.0",
  "lucide-react": "^0.564.0"
}
```

### Por que essas dependências?

- **React 19**: Features mais recentes (Suspense, Concurrent)
- **Leaflet**: Melhor biblioteca de mapas open-source
- **Gemini**: IA de ponta para análise de dados
- **Lucide**: Ícones modernos e otimizados

## 🧪 Testes (Planejado)

```
tests/
├── unit/
│   ├── services/
│   ├── utils/
│   └── components/
├── integration/
│   └── flows/
└── e2e/
    └── scenarios/
```

## 📈 Roadmap de Melhorias

### Curto Prazo
- [ ] Adicionar testes unitários
- [ ] Implementar cache de dados OSM
- [ ] Melhorar UX mobile

### Médio Prazo
- [ ] Integração com backend próprio
- [ ] Sistema de autenticação
- [ ] Exportação de relatórios em PDF

### Longo Prazo
- [ ] App mobile nativo
- [ ] Machine Learning próprio
- [ ] Blockchain para auditoria

## 🤔 Decisões Arquiteturais

### Por que React Leaflet em vez de Google Maps?
- ✅ Open-source e gratuito
- ✅ Mais controle sobre customizações
- ✅ Melhor para dados de OSM
- ❌ Menos features prontas que Google Maps

### Por que Gemini em vez de GPT?
- ✅ Melhor para análise de dados estruturados
- ✅ Custo-benefício superior
- ✅ Integração mais simples
- ❌ Menos conhecido que OpenAI

### Por que Vite em vez de CRA?
- ✅ Build extremamente rápido
- ✅ HMR instantâneo
- ✅ Menor bundle size
- ✅ Mais configurável

---

**Última atualização**: 2025-03-06
