# NotCat.sys - Sistema de Integridade de Concessionárias de Água

<div align="center">
  <img src="https://img.shields.io/badge/React-19.2.4-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.8.2-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-6.2.0-purple?style=for-the-badge&logo=vite" alt="Vite">
  <img src="https://img.shields.io/badge/Leaflet-1.9.4-green?style=for-the-badge&logo=leaflet" alt="Leaflet">
</div>

## 📋 Sobre o Projeto

**NotCat.sys** é uma plataforma de inteligência geoespacial desenvolvida para combater fraudes e irregularidades em concessionárias de água e saneamento. O sistema utiliza análise de dados de satélite, cruzamento com cadastros técnicos e inteligência artificial para identificar consumos não cadastrados, ligações clandestinas e poços artesianos irregulares.

### 🎯 Principais Funcionalidades

- **🗺️ Mapeamento Geoespacial**: Visualização em tempo real de edificações, consumidores e alertas
- **🤖 Análise com IA**: Processamento inteligente usando Google Gemini para detectar padrões
- **📊 Dashboard Executivo**: Métricas e KPIs em tempo real
- **🔍 Sistema de Alertas**: Detecção automática de irregularidades
- **📄 Relatórios Táticos**: Geração automática de relatórios de auditoria
- **🏢 Gestão Territorial**: Controle de áreas de concessão e filiais

## 🏗️ Estrutura do Projeto

```
notcat-refactored/
├── src/
│   ├── components/          # Componentes React
│   │   ├── landing/        # Componentes da landing page
│   │   ├── dashboard/      # Componentes do dashboard
│   │   └── views/          # Visualizações específicas
│   ├── services/           # Serviços e integrações
│   │   ├── geminiService.ts    # Integração com Google Gemini
│   │   └── osmService.ts       # Integração com OpenStreetMap
│   ├── utils/              # Utilitários e helpers
│   │   ├── helpers.ts      # Funções auxiliares
│   │   └── mapIcons.ts     # Ícones customizados do mapa
│   ├── config/             # Configurações
│   │   └── constants.ts    # Constantes da aplicação
│   ├── hooks/              # Custom React Hooks
│   ├── types.ts            # TypeScript interfaces
│   ├── App.tsx             # Componente principal
│   └── main.tsx            # Entry point
├── public/                 # Arquivos estáticos
├── .env.local             # Variáveis de ambiente
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Começando

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Chave de API do Google Gemini (opcional, para análise com IA)

### Instalação

1. **Clone o repositório** (ou use os arquivos do projeto)

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   
   Crie um arquivo `.env.local` na raiz do projeto:
   ```env
   VITE_GEMINI_API_KEY=sua_chave_api_aqui
   ```

   > **Nota:** A chave do Gemini é opcional. Sem ela, o sistema funcionará com dados mock.

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. **Acesse a aplicação:**
   
   Abra [http://localhost:5173](http://localhost:5173) no seu navegador

## 🔧 Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build de produção
```

## 🛠️ Tecnologias Utilizadas

### Core
- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server

### Mapeamento
- **Leaflet** - Biblioteca de mapas interativos
- **React Leaflet** - Componentes React para Leaflet
- **OpenStreetMap** - Dados geoespaciais

### IA e Análise
- **Google Gemini** - Análise inteligente de dados
- **@google/genai** - SDK do Gemini

### UI/UX
- **Lucide React** - Biblioteca de ícones
- **Tailwind CSS** - Estilização (via classes)

## 📊 Funcionalidades Detalhadas

### 1. Sistema de Mapeamento
- Visualização de edificações residenciais
- Marcadores de consumidores ativos/inativos
- Polígonos de áreas de concessão
- Localização de poços artesianos
- Filiais e matriz da concessionária

### 2. Detecção de Irregularidades
- **Consumo não cadastrado**: Edificações sem registro de consumidor
- **Poços artesianos**: Identificação de fontes alternativas de água
- **Análise de padrões**: Cruzamento de dados cadastrais com satélite

### 3. Gestão de Alertas
- Classificação por severidade (alta, média, baixa)
- Status de investigação
- Geração automática de ordens de serviço
- Histórico de resoluções

### 4. Relatórios Inteligentes
- Análise executiva gerada por IA
- Cálculo de perda de receita
- Recomendações táticas
- Nível de risco operacional

## 🔐 Segurança e Privacidade

- Dados sensíveis nunca são compartilhados com APIs externas
- Análise de IA processa apenas dados agregados
- Sistema local-first com opções de deploy privado

## 🚢 Deploy

### Build de Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `dist/`

### Deploy Recomendado

- **Vercel** (recomendado para rapidez)
- **Netlify**
- **GitHub Pages**
- Servidor próprio com nginx

### Exemplo de Deploy no Vercel

```bash
npm install -g vercel
vercel --prod
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto é proprietário e confidencial.

## 📞 Suporte

Para suporte, entre em contato através de:
- Email: suporte@notcat.sys
- Issues no GitHub

---

<div align="center">
  Desenvolvido com 💧 para um futuro mais sustentável
</div>
