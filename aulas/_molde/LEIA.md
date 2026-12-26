# Molde das aulas

- `c/<nome>.js`: conteúdo de cada aula. `f/<nome>/`: fotos com crédito.
- `node build.js <nome>` junta tudo em `out/<nome>/index.html` (usa o modelo da skill site-aula e o pacote npm `undraw-svg`; ajuste os caminhos no começo do arquivo).
- Para pôr vídeo: `vid:{id:'CODIGO',p:'frase'}` no conteúdo (com `w:1` se for deitado) e `video:'CODIGO'` no cartão do `index.html` do site.
