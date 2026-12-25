#!/bin/zsh
cd "${0:A:h}" || exit 1
umask 077
runtime/env/bin/python control.py start
for i in {1..30}; do
 if curl -fsS http://127.0.0.1:8686/api/health >/dev/null 2>&1; then
 echo '点歌台 http://127.0.0.1:8686'
 [[ $1 == --no-open ]] || open http://127.0.0.1:8686
 exit 0
 fi
 sleep 1
done
echo '启动失败，请查看 logs/web.log'
