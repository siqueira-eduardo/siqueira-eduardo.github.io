# siqueira-eduardo.github.io

Portfólio de Eduardo Siqueira: uma xilogravura de cordel em 3D. Um telefone toca no Sertão, o chamado corre pelo fio dos postes e, conforme a página rola, o dia passa e cada projeto aparece como um lugar da estrada.

No ar: https://siqueira-eduardo.github.io/

## O que é cada coisa

- `index.html`: textos e links. `estilo.css`: visual da página.
- `app.js`: gerado, não editar. O código está em `codigo/src/`:
  - `lugares.js`: os objetos 3D (casa, cobogó, campo, tabuleiro, feira, pizzarias, telefone, moto), todos feitos em código.
  - `tinta.js`: a impressão em gravura (talho, contorno, papel e tinta fora de registro).
  - `mundo.js`: câmera, hora do dia e cores de cada parada.
  - `app.js`: rolagem, botões e a lista de projetos do varal.
- `img/`: telas dos projetos e cenas de reserva. `fonte/`: Gasoek One e Hepta Slab, com as licenças.

## Mudar e gerar de novo

Texto e link de cada parada: direto no `index.html`. Projetos do varal: a lista `PROJ`, em `codigo/src/app.js`. Depois de mexer em `codigo/`:

```
cd codigo
npm install
npm run site
```

Para ver no computador, rode `python3 -m http.server` nesta pasta.

## Cuidados

- Sem 3D no aparelho, cada parada mostra a cena já impressa (`img/cena-*.webp`).
- Quem pede menos movimento vê tudo parado. Em aparelho lento, a resolução cai sozinha.

Siqueira Enterprise.
