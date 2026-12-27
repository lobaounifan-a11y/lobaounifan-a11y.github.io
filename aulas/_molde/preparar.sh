#!/bin/bash
# Prepara o gerador numa máquina nova: ilustrações do unDraw. Precisa da skill site-aula instalada.
mkdir -p /tmp/undraw-cache && npm i --silent --no-fund --no-audit --prefix /tmp/undraw-cache undraw-svg && ls /tmp/undraw-cache/node_modules/undraw-svg/svgs | wc -l
ls /root/.claude/plugins/synced/*/site-aula/skills/site-aula/modelo/src.html
