# Dra. Luara Luiza · Website

Site da Dra. Luara Luiza, cirurgiã-dentista (CRO-PE 17.503). Página única, mobile first, feita com [Astro](https://astro.build): HTML estático, imagens otimizadas em WebP e quase nenhum JavaScript.

## Conteúdo

- Textos, formação, clínicas e contatos: `src/data/site.ts`
- Fotos de trabalhos: `src/assets/work/` · retratos: `src/assets/portrait/`
- Página e estilos: `src/pages/index.astro`, `src/styles/global.css`
- Fontes da marca (Rieskeda, Kaelia): `src/fonts/`

Para mostrar os botões de WhatsApp/Instagram/e-mail (e o botão flutuante "Agendar" no celular), preencha `contact` em `src/data/site.ts`.

## Rodando (via Docker)

```bash
docker compose up --build          # http://localhost:4321
```

Ou, sem compose:

```bash
docker run --rm -v "$PWD":/app -w /app node:24-alpine npm install
docker run --rm -v "$PWD":/app -w /app node:24-alpine npm run build    # gera dist/
docker run --rm -p 4321:4321 -v "$PWD":/app -w /app node:24-alpine npx astro preview --host 0.0.0.0
```

## Publicação

Cada push na branch `main` roda `.github/workflows/deploy.yml`, que gera o site e publica no GitHub Pages (Settings → Pages → Source: GitHub Actions), no domínio **draluaraluiza.com.br**.

DNS (Hostinger): registros `A` de `@` para 185.199.108.153, 185.199.109.153, 185.199.110.153 e 185.199.111.153, e `CNAME` de `www` para `ppereiradev.github.io`.
