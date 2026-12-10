# AI Coding with Free Tools

A beginner manual for AI-assisted coding without monthly subscriptions. Covers Ollama, free AI coding tiers, open models, and prompt setup, with local-first steps and a printable tool list.

Written in plain English, "like a friend would," by **Asdale Dynamics, LLC** &mdash; the indie publisher behind _The Massive AI Manual_ and dylanasdale.github.io.

## What this is

- **docs/** &mdash; four beginner guides in Markdown (3,157 words total):
  - [ollama-setup.md](docs/ollama-setup.md) &mdash; install Ollama, pull coding models, run offline, connect to VS Code
  - [free-tiers.md](docs/free-tiers.md) &mdash; every genuine free AI coding option and what each lacks
  - [prompt-setup.md](docs/prompt-setup.md) &mdash; copy-paste prompt templates for explaining, writing, and fixing code
  - [printable-tool-list.md](docs/printable-tool-list.md) &mdash; one-page printable tool list
- **site/** &mdash; a static HTML version of the same manual (index.html plus one page per guide, shared CSS)
- **test/site.test.js** &mdash; automated offline tests run with `node --test`

## Usage

Read the guides in the docs folder, or open the static site in your browser:

```bash
# Open the HTML site in your default browser
open site/index.html        # macOS
start site/index.html       # Windows
xdg-open site/index.html    # Linux
```

Your first $0 AI coding setup, in three commands:

```bash
# Install Ollama (Linux/macOS; Windows: download from https://ollama.com/download)
curl -fsSL https://ollama.com/install.sh | sh

# Pull a free coding model (works offline after this)
ollama pull qwen2.5-coder:7b

# Try it
ollama run qwen2.5-coder:7b
```

Then install [VS Code](https://code.visualstudio.com/) and the Continue extension to bring that model inside your editor. Full steps are in [docs/ollama-setup.md](docs/ollama-setup.md).

## Tests

This project has no build step. Verify everything offline with Node:

```bash
npm test
```

Tests check that the HTML pages and docs exist, contain required sections, and that internal links work.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

Credit Asdale Dynamics, LLC.
