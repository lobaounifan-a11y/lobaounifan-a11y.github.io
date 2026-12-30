# Site do Professor Lobão

Vitrine pública dos projetos do Professor Lobão, para as pessoas verem e usarem o que ele cria.

Sempre que ele fizer um site novo:
1. Publique o projeto no GitHub Pages, no repositório próprio dele, e confirme que a publicação terminou.
2. Inclua o projeto na lista `PROJETOS` do `index.html`, com capa real em `img/` (WebP, 1120x700), descrição curta e botão. Em `s`, use o id da seção certa da lista `SECOES`: palestrante, uso-de-ia, concursos, jogos (os jogos do Mais Geo), role-em-goiania (só as aulas do jogo de Goiânia), corrida-do-relevo (só as aulas do jogo, que ficam fixas ali) ou geografia-fundamental (aulas novas).
3. O botão abre o projeto funcionando (`https://lobaounifan-a11y.github.io/<repositório>/`). Nunca use "Abrir no GitHub" nem links para o código.

O conteúdo de cada aula e o gerador ficam em `aulas/_molde/` (veja o LEIA.md).

Aulas em HTML feitas a partir dos vídeos ficam em `aulas/<nome>/index.html`, neste repositório, com capa em `img/<nome>.webp`. Quando houver vídeo no canal (youtube.com/@MaisGeo), ponha o código em `video` no `PROJETOS` (e `largo:1` se for deitado): o cartão ganha o botão "Ver o vídeo". A aula também leva o vídeo embutido.

## Fluxo padrão do Mais Geo

Quando ele pedir um vídeo, faça tudo sem esperar novo pedido (skill `noticia-mais-geo`):
1. Vídeo vertical com o Lobinho, o Velho Rocha e a narradora. Ele não grava, e os avatares dos professores não entram no vídeo. Todo vídeo sai com a luz do jogo ligada (`luz.js` do modelo): ruído procedural, normal map, roughness, céu HDRI, bloom, reflexo planar, partículas, luz volumétrica, motion blur e color grading.
2. Legendas para YouTube, Instagram e TikTok, capa, créditos e fontes.
3. Aula em HTML pelo `aulas/_molde/`, sempre com os avatares dos dois professores, Rocha e Lobão, na aula e na capa.
4. Publicação aqui (aula e cartão no `PROJETOS`) e no site do Mais Geo (repositório `mais-geo`: bloco em `aulas.js` e `python3 playlists.py`).
5. Quando ele disser que postou, ache o vídeo no canal e ponha na aula e nos cartões dos dois sites.

Ficam fora do site, a pedido dele: Tríplice Inteligência, Vendas do curso e o repositório `Superprofessor-` (a versão final é `Ia-na-educa-o-`).
