#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
MODEL="${MODEL:-huihui_ai/qwen3.5-abliterated:9b}"

[ -f .env ] || echo "SEARXNG_SECRET=$(openssl rand -hex 32)" > .env
mkdir -p downloads

files=(-f docker-compose.yml)
if command -v nvidia-smi >/dev/null 2>&1; then files+=(-f docker-compose.gpu.yml); fi

docker compose "${files[@]}" up -d
until docker compose exec -T ollama ollama list >/dev/null 2>&1; do sleep 2; done
docker compose exec -T ollama ollama pull "$MODEL"

echo "Ready: http://localhost:3000"
