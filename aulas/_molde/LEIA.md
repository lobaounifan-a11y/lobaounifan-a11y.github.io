# Molde das aulas

- `c/<nome>.js`: conteúdo de cada aula. `f/<nome>/`: fotos com crédito.
- `node build.js <nome>` junta tudo em `out/<nome>/index.html` (usa o modelo da skill site-aula e o pacote npm `undraw-svg`; ajuste os caminhos no começo do arquivo).
- Para pôr vídeo: `vid:{id:'CODIGO',p:'frase'}` no conteúdo (com `w:1` se for deitado) e `video:'CODIGO'` no cartão do `index.html` do site.
- Máquina nova: `bash preparar.sh` baixa as ilustrações e confere se a skill site-aula está instalada.
- **As aulas de Geografia têm os dois professores, Rocha e Lobão.** O `build.js` põe a dupla sozinho (`dois.js`, `dupla.webp`, `rostos.webp`). Só aula do Professor Lobão sozinho leva `so:1` no começo do conteúdo.
- Capa: inclua a aula na lista `C` do `capas.js`, crie a pasta `capas/` e rode `node capas.js <nome>`; depois grave como `img/<nome>.webp`. Para capa sem a dupla, ponha o nome em `SO`.
- Não envie as pastas `out/`, `cap/` e `capas/`.
