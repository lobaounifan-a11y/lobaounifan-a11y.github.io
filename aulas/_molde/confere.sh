cd "$(dirname "$0")"; S=$(echo /root/.claude/plugins/synced/*/site-aula/skills/site-aula)
for i in "$@"; do (mkdir -p cap/$i; node $S/scripts/conferir.js out/$i/index.html cap/$i > cap/$i.log 2>&1; python3 folha.py cap/$i 6 30 cap/$i.png)& done; wait
for i in "$@"; do echo "== $i"; grep -v "agent-proxy\|capturas" cap/$i.log; done
