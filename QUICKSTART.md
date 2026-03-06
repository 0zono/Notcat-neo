# 🚀 QUICK START - NotCat.sys

## ⚡ Começando em 3 Passos

### 1️⃣ Instalar Dependências
```bash
npm install
```

Isso vai instalar:
- React 19
- TypeScript
- Vite
- Leaflet (mapas)
- Lucide React (ícones)
- Google Gemini SDK

**Tempo estimado**: 2-3 minutos

### 2️⃣ (Opcional) Configurar API do Gemini

Se você quiser usar análise com IA:

1. Obtenha uma chave em: https://makersuite.google.com/app/apikey
2. Edite o arquivo `.env.local`:
```env
GEMINI_API_KEY=sua_chave_aqui
```

**Nota**: O sistema funciona SEM a chave usando dados mock!

### 3️⃣ Rodar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📝 Scripts Disponíveis

```bash
npm run dev      # Servidor de desenvolvimento (porta 3000)
npm run build    # Build para produção
npm run preview  # Preview da build de produção
```

## 🐛 Troubleshooting

### Erro: "vite: not found"
**Solução**: Rode `npm install` primeiro

### Erro: "Cannot find module"
**Solução**: 
1. Delete `node_modules/`
2. Delete `package-lock.json`
3. Rode `npm install` novamente

### Mapa não carrega
**Solução**: Verifique se tem internet (usa tiles do OpenStreetMap)

### Port 3000 já em uso
**Solução**: Pare o outro servidor ou mude a porta no `vite.config.ts`

## 📦 O Que Está Incluído

```
notcat-refactored/
├── src/
│   ├── App.tsx              ← Aplicação principal
│   ├── main.tsx             ← Entry point
│   ├── index.css            ← Estilos globais
│   ├── types.ts             ← Tipos TypeScript
│   ├── services/
│   │   ├── geminiService.ts ← IA do Gemini
│   │   └── osmService.ts    ← OpenStreetMap
│   ├── utils/
│   │   ├── helpers.ts       ← Funções auxiliares
│   │   └── mapIcons.ts      ← Ícones do mapa
│   └── config/
│       └── constants.ts     ← Constantes
├── index.html               ← HTML principal
├── package.json             ← Dependências
├── tsconfig.json            ← Config TypeScript
└── vite.config.ts           ← Config Vite
```

## 🎯 Próximos Passos

Depois que estiver rodando:

1. **Explore a aplicação**
   - Clique em "Buscar Imóveis" para carregar edificações
   - Veja os alertas no mapa
   - Experimente as diferentes views (Mapa, Lista, Dados, etc)

2. **Leia a documentação**
   - `README.md` - Visão geral completa
   - `ARCHITECTURE.md` - Como o código está organizado
   - `DEPLOY.md` - Como fazer deploy

3. **Personalize**
   - Mude as cores em `src/config/constants.ts`
   - Adicione novos componentes em `src/components/`
   - Crie novos hooks em `src/hooks/`

## 💡 Dicas

### Desenvolvimento Rápido
- Use `npm run dev` para hot-reload automático
- Mudanças aparecem instantaneamente no navegador
- Console do navegador mostra erros úteis

### Performance
- O projeto já está otimizado
- Build de produção usa code-splitting
- Mapas usam virtualização de marcadores

### Git
Não esqueça de commitar:
```bash
git add .
git commit -m "feat: initial setup"
```

## 📞 Precisa de Ajuda?

1. Veja os arquivos de documentação:
   - `REFACTORING_SUMMARY.md`
   - `README.md`
   - `ARCHITECTURE.md`

2. Verifique o console do navegador para erros

3. Certifique-se que instalou as dependências: `npm install`

---

**Pronto para começar! Execute `npm install` e depois `npm run dev` 🚀**
