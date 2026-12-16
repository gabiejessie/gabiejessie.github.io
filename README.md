# Gab & Jess — site do casamento

Site estático (HTML, CSS e JS puro), sem build. Publicado no GitHub Pages.

## Estrutura

```
index.html            página única
favicon.svg
.nojekyll             avisa o GitHub Pages para servir os arquivos como estão
assets/
  css/styles.css      todo o visual
  js/config.js        textos, datas, endereços, Pix, presentes e paleta  ← edite aqui
  js/app.js           comportamento (contagem, RSVP, Pix, presentes e paginação)
  js/gift-icons.js    ilustrações dos presentes (a chave vai em `icon` no config)
  img/logo.jpeg
  img/pix.jpeg        QR Code Pix estático
  img/aquarela.jpg    moldura de aquarela (fundo do topo no celular)
  img/ramo-*.jpg      recortes da aquarela usados como enfeites
  img/historia-*.jpg  fotos da seção Nossa história (texto direto no index.html)
  img/pet-*.jpg       galeria dos bichos da família
referencias/          material de apoio (fora do git, ver .gitignore)
```

## Editar conteúdo

Quase tudo fica em `assets/js/config.js`:

- `names`, `dateISO`, `dateLabel`, `dateShort`, `time`: nomes e data. `dateISO` alimenta a contagem regressiva e o link "Adicionar à agenda".
- `ceremony*` e `celebration*`: locais. Os links do mapa são gerados a partir deles.
- `arrivalNote`, `dressCode`, `palette`: orientações para convidados.
- `rsvpDeadline`: prazo de confirmação (vazio = não mostra).
- `whatsappNumber`: só dígitos, com 55 + DDD. A confirmação abre o WhatsApp com a mensagem pronta; nada é salvo no site.
- `pixKey`, `pixName` (até 25 caracteres, sem acento), `pixCity` (até 15, sem acento), `pixCopyPaste` (código do QR em `img/pix.jpeg`).
- `gifts`: presentes (`title`, `amount`, `icon` e, se quiser, `description`). Cada um gera um QR Code Pix com o valor já preenchido. A lista mostra 6 por página no computador e 5 no celular.

Se a chave Pix mudar, atualize também `assets/img/pix.jpeg` e `pixCopyPaste`. Teste os QR Codes com o app do banco antes de divulgar.

## Rodar localmente

```
python3 -m http.server 8000
```

e abra http://localhost:8000.

## Publicar no GitHub Pages (conta gabiejessie)

1. Crie o repositório **gabiejessie.github.io** (público) na conta `gabiejessie`.
2. Suba os arquivos:
   ```
   git add .
   git commit -m "Site do casamento"
   git branch -M main
   git remote add origin https://github.com/gabiejessie/gabiejessie.github.io.git
   git push -u origin main
   ```
3. Em **Settings → Pages**: Source = *Deploy from a branch*, branch `main`, pasta `/ (root)`.
4. Em alguns minutos o site fica em https://gabiejessie.github.io.
