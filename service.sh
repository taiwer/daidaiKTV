#!/bin/zsh
cd "${0:A:h}" || exit 1
export PATH="$PWD/runtime:$PATH" HOST=127.0.0.1 MODEL_DIR="$PWD/models" JOBS_DIR="$PWD/runtime/jobs" SEPARATOR_MODEL=UVR_MDXNET_KARA_2.onnx
if [[ $1 == web ]]; then
 export HOST=0.0.0.0 PORT=8686 NODE_ENV=production
 exec runtime/node Netease-KTV-main/apps/server/dist/index.js
else
 export PORT=9000
 exec runtime/env/bin/python -u Netease-KTV-main/separator/app.py
fi
