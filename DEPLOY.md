# 🚀 Guia de Deploy - NotCat.sys

Este guia apresenta diferentes opções para fazer deploy da aplicação NotCat.sys.

## 📋 Pré-requisitos para Deploy

Antes de fazer deploy, certifique-se de:

1. ✅ O projeto build sem erros: `npm run build`
2. ✅ Todas as variáveis de ambiente estão configuradas
3. ✅ Os testes passam (quando implementados)
4. ✅ A aplicação funciona localmente: `npm run preview`

## 🌐 Opção 1: Vercel (Recomendado)

### Por que Vercel?
- ✅ Deploy automático via Git
- ✅ Preview de branches
- ✅ CDN global
- ✅ Certificado SSL automático
- ✅ Zero configuração para Vite/React

### Deploy via CLI

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Fazer login
vercel login

# 3. Deploy para preview
vercel

# 4. Deploy para produção
vercel --prod
```

### Deploy via GitHub

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "Import Project"
3. Conecte seu repositório GitHub
4. Configure as variáveis de ambiente:
   - `VITE_GEMINI_API_KEY`
5. Click "Deploy"

### Configuração de Variáveis de Ambiente

No dashboard da Vercel:
```
Settings → Environment Variables → Add

Name: VITE_GEMINI_API_KEY
Value: your_api_key_here
```

## 🔷 Opção 2: Netlify

### Deploy via CLI

```bash
# 1. Instalar Netlify CLI
npm install -g netlify-cli

# 2. Fazer login
netlify login

# 3. Build da aplicação
npm run build

# 4. Deploy
netlify deploy --prod --dir=dist
```

### Deploy via GitHub

1. Acesse [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Conecte GitHub e selecione o repositório
4. Configurações:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Adicione variáveis de ambiente
6. Click "Deploy site"

### netlify.toml (opcional)

Crie na raiz do projeto:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

## 📄 Opção 3: GitHub Pages

### Configuração

1. Instale gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Adicione ao `package.json`:
```json
{
  "homepage": "https://seu-usuario.github.io/notcat",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Configure o `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/notcat/',  // Nome do seu repositório
  // ... resto da config
})
```

4. Deploy:
```bash
npm run deploy
```

5. No GitHub, vá em Settings → Pages e configure:
   - **Source**: Deploy from a branch
   - **Branch**: gh-pages

## 🐳 Opção 4: Docker

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Comandos Docker

```bash
# Build da imagem
docker build -t notcat:latest .

# Rodar container
docker run -p 8080:80 notcat:latest

# Com variáveis de ambiente
docker run -p 8080:80 \
  -e VITE_GEMINI_API_KEY=your_key \
  notcat:latest
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:80"
    environment:
      - VITE_GEMINI_API_KEY=${GEMINI_API_KEY}
    restart: unless-stopped
```

## ☁️ Opção 5: AWS S3 + CloudFront

### 1. Build da aplicação
```bash
npm run build
```

### 2. Criar bucket S3
```bash
aws s3 mb s3://notcat-app
```

### 3. Configurar bucket para hosting
```bash
aws s3 website s3://notcat-app \
  --index-document index.html \
  --error-document index.html
```

### 4. Upload dos arquivos
```bash
aws s3 sync dist/ s3://notcat-app --delete
```

### 5. Configurar CloudFront (opcional)
- Melhora performance global
- Adiciona HTTPS
- Cache em edge locations

## 🔧 Configurações Importantes

### Variáveis de Ambiente por Plataforma

#### Vercel/Netlify
```env
VITE_GEMINI_API_KEY=your_key_here
```

#### Docker
```env
# .env.production
VITE_GEMINI_API_KEY=your_key_here
```

#### Build local
```bash
# Linux/Mac
VITE_GEMINI_API_KEY=xxx npm run build

# Windows PowerShell
$env:VITE_GEMINI_API_KEY="xxx"; npm run build
```

### Headers de Segurança Recomendados

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline';" always;
```

## 🎯 Checklist de Deploy

Antes de fazer deploy em produção:

- [ ] Build funciona sem erros
- [ ] Variáveis de ambiente configuradas
- [ ] API keys são válidas e têm limites adequados
- [ ] Performance testada (Lighthouse score > 90)
- [ ] Responsividade testada em mobile
- [ ] Links e navegação funcionam
- [ ] Fallbacks para erros de API funcionam
- [ ] Console sem erros críticos
- [ ] Analytics configurado (opcional)
- [ ] Backup do código em repositório Git

## 📊 Monitoramento Pós-Deploy

### Ferramentas Recomendadas

1. **Vercel Analytics** (se usando Vercel)
   - Performance monitoring incluído
   - Web Vitals tracking

2. **Google Analytics**
   ```html
   <!-- Adicionar no index.html -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   ```

3. **Sentry** (monitoramento de erros)
   ```bash
   npm install @sentry/react
   ```

4. **Uptime Monitoring**
   - UptimeRobot (gratuito)
   - Pingdom
   - StatusCake

## 🔄 CI/CD Automático

### GitHub Actions

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          VITE_GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🚨 Troubleshooting

### Build falha com erro de memória
```bash
# Aumentar limite de memória do Node
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

### Páginas retornam 404 após deploy
- Configure redirect para `index.html` (SPA)
- Verifique se `base` no vite.config está correto

### Variáveis de ambiente não funcionam
- Certifique-se de usar prefixo `VITE_`
- Rebuild após adicionar variáveis
- No cliente, use `import.meta.env.VITE_*`

### Mapa não carrega
- Verifique CSP headers
- Verifique se tiles do OpenStreetMap são acessíveis
- Check browser console para erros CORS

## 📞 Suporte

Para problemas de deploy:
1. Consulte a documentação da plataforma escolhida
2. Verifique os logs de build
3. Abra uma issue no repositório
4. Contate suporte@notcat.sys

---

**Boa sorte com seu deploy! 🚀**
