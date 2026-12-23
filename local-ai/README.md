# Local PDF-finding AI

Open WebUI + Ollama + SearXNG, with an abliterated model and a PDF search tool.
The model and chats stay on your machine. Search queries and downloads still go
out to the internet.

## Setup

You need Docker with Compose, and about 16 GB of RAM for the default model.

1. Run `./start.sh`. The first run downloads several GB.
2. Open http://localhost:3000 and create the admin account.
3. Go to Workspace > Tools, add a tool, paste in `tools/pdf_search.py`, and save.
4. Go to Admin Panel > Settings > Models, edit the model, enable **PDF Search**
   under Tools, and set Function Calling to **Native** under Advanced Params.
5. Ask: "Find a PDF about enzyme kinetics, download it, and summarize page 1."

Files land in `local-ai/downloads/`.

## Options

- Other model: `MODEL=huihui_ai/qwen3.5-abliterated:4b ./start.sh` (less RAM).
- NVIDIA GPU: picked up automatically by `start.sh`.
- Mac: Docker cannot use the Apple GPU. For speed, run Ollama natively and point
  `OLLAMA_BASE_URL` at `http://host.docker.internal:11434`.
- Stop: `docker compose stop`.

## Limits

- Small local models get facts wrong. Check MCAT content against a trusted source.
- Scanned PDFs have no text to read.
- Search engines sometimes rate-limit SearXNG, which gives empty results.
