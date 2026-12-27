#!/bin/bash
# Uso: testar.sh <zip da versão>. Roda no Windows do GitHub.
set -u; H() { echo "[$(date +%T)] $*"; }; A="$(cd "$(dirname "$0")" && pwd)"; T="$RUNNER_TEMP/niko"; mkdir -p "$T/www"; W="$(cygpath -m "$T")"; cp "$1" "$T/www/boa.zip"; cp "$1" "$T/www/fechar.zip"
# uma versão que não abre, para provar que o programa volta sozinho
[ -f "$T/www/quebrada.zip" ] || [ "${MODOS:-quebrada}" != quebrada ] || mkdir "$T/ruim" && [ -d "$T/ruim" ] && [ ! -f "$T/www/quebrada.zip" ] && (cd "$T/ruim" && /c/Windows/System32/tar.exe -xf ../www/boa.zip && npx --yes @electron/asar@4 extract resources/app.asar "$W/app" && sed -i '1i process.exit(1)' "$W/app/main.js" && npx --yes @electron/asar@4 pack "$W/app" resources/app.asar && 7z a -tzip -mx1 "$W/www/quebrada.zip" . > /dev/null)
ls -la "$T/www"; falhou=0
cp "$1" "$T/www/teclas.zip"
for modo in ${MODOS:-boa fechar quebrada teclas}; do H "começa $modo"
  P="$T/Meus Programas é/$modo"; rm -rf "$P" "$T/dados"; mkdir -p "$P" "$T/dados"; /c/Windows/System32/tar.exe -xf "$W/www/boa.zip" -C "$(cygpath -m "$P")"; echo velha > "$P/resources/sou-a-velha.txt"; echo meu > "$P/meu.txt"
  echo "$modo" > "$T/www/modo"; echo "$modo" > "$T/modo"; rm -f "$T/log.txt" "$T/ja"; node "$A/servidor.js" "$W/www" 9.9.9 & S=$!; sleep 2
  export TESTE_DIR="$W" OVERLAY_DADOS="$W/dados" OVERLAY_TESTE="$(cygpath -m "$A")/usar.js" OVERLAY_ATUALIZA='{"casa":"http://127.0.0.1:8977","limparEm":10000}'
  (sleep 200; taskkill //F //IM NikosStash.exe) > /dev/null 2>&1 & K=$! # se algo travar, não fica preso
  (cd "$P" && timeout 180 ./NikosStash.exe > "$T/saida.txt" 2>&1)
  H 'a primeira fechou'
  if [ "$modo" = fechar ]; then sleep 5; for i in $(seq 60); do [ -f "$P/resources/sou-a-velha.txt" ] || break; sleep 1; done; sleep 8; (cd "$P" && timeout 120 ./NikosStash.exe >> "$T/saida.txt" 2>&1); else for i in $(seq 100); do grep -q FINAL "$T/log.txt" 2>/dev/null && break; sleep 1; done; sleep 6; fi
  H 'conferindo'
  kill $S $K 2>/dev/null; taskkill //F //IM NikosStash.exe > /dev/null 2>&1; echo "=== $modo"; cat "$T/log.txt"; ls "$P" | tr '\n' ' '; echo; cat "$T/dados/atualizacao.json" 2>/dev/null; tail -25 "$T/saida.txt"
  case $modo in teclas) quer="WINDOWS ok";; quebrada) quer="FINAL velha liga=Standard anterior=false meu=true";; *) quer="FINAL nova liga=Standard anterior=false meu=true";; esac
  if grep -q "$quer" "$T/log.txt" && grep -q "WINDOWS ok" "$T/log.txt"; then echo "OK $modo"; else echo "FALHOU $modo: esperava $quer"; falhou=1; fi
  [ "$modo" = teclas ] || grep -q 'LIMPO true' "$T/log.txt" || { echo 'FALHOU limpeza'; falhou=1; }
  if [ "$modo" = teclas ]; then grep -qF 'TECLAS [[true,true,false],[false,false,false],[false,false,false]] copiou de verdade' "$T/log.txt" || { echo "FALHOU teclas"; falhou=1; }; fi
  echo "processos: $(tasklist | wc -l) do programa: $(tasklist | grep -ciE 'NikosStash|luajit') lista: $(tasklist | awk '{print $1}' | sort | uniq -c | sort -rn | head -12 | tr -s ' ' | tr '\n' ',')"
done
exit $falhou
