# Las Vegas de bolso

Guia offline de comida e atrações em Las Vegas, de 15 a 22 de dezembro de 2026.
É um app web instalável (PWA): depois da primeira abertura, funciona sem internet.

## Como publicar no GitHub Pages

1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e toque em **Save**.
3. Espere 1 a 2 minutos. O endereço aparece no topo da mesma página:
   `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

## Como instalar no Android

1. Abra o endereço no **Chrome** com internet.
2. Toque em **Instalar app** no topo da página (ou no menu ⋮ → **Instalar app** / **Adicionar à tela inicial**).
3. Espere aparecer "✓ Pronto para usar sem internet". A partir daí abre pelo ícone, mesmo sem rede.

## Arquivos

- `index.html`: o app inteiro, com dados e fontes embutidos.
- `sw.js`: guarda o app no celular para uso offline. Ao publicar mudanças, aumente o número em `lvb-v3`.
- `manifest.webmanifest` e `icon-*.png`: nome, cores e ícone do app.

O botão Mapa abre o Google Maps e precisa de internet. Favoritos e "já fomos" ficam salvos só no celular.
