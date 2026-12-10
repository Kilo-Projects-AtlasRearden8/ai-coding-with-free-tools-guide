# STATUS

## What was built

A beginner manual for AI-assisted coding without monthly subscriptions, built in `/workspace/kilo-lab/ai-coding-with-free-tools-guide`.

- `idea.md` — idea qualification (VERDICT: BUILD) with Problem, Who, Today, Alternatives, Why this wins
- `docs/ollama-setup.md` — install Ollama, pull open coding models, run offline, connect to VS Code via Continue
- `docs/free-tiers.md` — Ollama, VS Code + Continue, GitHub Copilot free tier, Amazon Q Developer free tier, Hugging Face Chat, Poe, LMSYS, employer/school access; comparison table and starter combination
- `docs/prompt-setup.md` — prompt anatomy, copy-paste templates (explain, write function, fix bug, refactor, terminal commands), project context, local-model tips, saved prompts, cheat sheet, safety reminders
- `docs/printable-tool-list.md` — one-page printable tool list with get-started commands
- `site/index.html` — static HTML landing page linking to all guides
- `site/ollama.html`, `site/free-tiers.html`, `site/prompt-setup.html`, `site/tool-list.html` — HTML versions of the four guides
- `site/assets/style.css` — shared site stylesheet
- `README.md` — project overview, Usage section with copy-paste commands, test command, credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — `"test": "node --test"`
- `test/site.test.js` — 39 automated offline tests
- `STATUS.md` — this file

## How to run it

Open the static site in a browser:

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

Or read the Markdown guides in `docs/`.

First $0 AI coding setup:

```bash
# Install Ollama (Linux/macOS; Windows: download from https://ollama.com/download)
curl -fsSL https://ollama.com/install.sh | sh

# Pull a free coding model (works offline after this)
ollama pull qwen2.5-coder:7b

# Try it
ollama run qwen2.5-coder:7b
```

Then install VS Code and the Continue extension pointed at your Ollama model (full steps in `docs/ollama-setup.md`).

## Verification results

`npm test` (runs `node --test`):

```
# tests 39
# suites 9
# pass 39
# fail 0
```

Tests verify: all 5 HTML pages exist, internal links resolve, pages have title/nav/main/footer and Asdale Dynamics credit, CSS exists, 4 docs exist with 3,157 total words (>= 3000) and local links, README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC, LICENSE is MIT with the exact copyright line on its own line, no `.github/workflows` directory exists, and no files contain real key patterns.

No build step is required; the site is static HTML. No server, no API keys, no secrets, no personal data in any file. No `.github/workflows` files were created.

## Known gaps

- No human-editor proofreading pass; written by AI assistant in the Asdale Dynamics "like a friend would" voice.
- HTML pages are hand-converted from the Markdown guides; if the Markdown is updated, the HTML should be updated by hand (no build pipeline).
- Ollama model download sizes assume typical quantized versions; actual sizes may vary by version.
- Tested offline on Linux with Node v20.19.2 only; not tested on Windows or macOS.
- Free tiers cited (GitHub Copilot, Amazon Q Developer) reflect publicly stated terms and may change; check provider pages for current limits.

Credit Asdale Dynamics, LLC.
