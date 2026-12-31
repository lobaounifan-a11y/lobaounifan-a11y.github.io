# Molde das aulas

- `c/<nome>.js`: conteúdo de cada aula. `f/<nome>/`: fotos com crédito.
- `node build.js <nome>` junta tudo em `out/<nome>/index.html` (usa o modelo da skill site-aula e o pacote npm `undraw-svg`; ajuste os caminhos no começo do arquivo).
- Para pôr vídeo: `vid:{id:'CODIGO',p:'frase'}` no conteúdo (com `w:1` se for deitado) e `video:'CODIGO'` no cartão do `index.html` do site.
- Máquina nova: `bash preparar.sh` baixa as ilustrações e confere se a skill site-aula está instalada.
- **As aulas de Geografia têm os dois professores, Rocha e Lobão.** O `build.js` põe a dupla sozinho (`dois.js`, `dupla.webp`, `rostos.webp`). Só aula do Professor Lobão sozinho leva `so:1` no começo do conteúdo.
- Perfil de relevo real: `perfis.js` traz cinco cortes do Brasil (elevação SRTM). Veja o uso em `c/relevo-sul.js`. As quatro rotas do voo do Lobinho são `voo1` a `voo4` (uso em `c/voo-pelo-relevo.js`).
- Para mandar a turma a um jogo antes do quiz: `jogo:{u:'link',h:'título',p:'frase',l:[passos],d:'dica'}` no conteúdo. Exemplo em `c/relevo-centro-sudeste.js`; a imagem é `f/<aula>/jogo.webp` ou, se não houver, `jogo.webp`.
- Mapas do Brasil para os slides `dg`: `mapa-brasil.py` gera o `mapa-brasil.json`. Exemplo em `c/brasil-em-15-cidades.js`.
- Capa: inclua a aula na lista `C` do `capas.js`, crie a pasta `capas/` e rode `node capas.js <nome>`; depois grave como `img/<nome>.webp`. Para capa sem a dupla, ponha o nome em `SO`.
- Não envie as pastas `out/`, `cap/` e `capas/`.
