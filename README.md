# AI Coding with Free Tools

A beginner-friendly manual for AI-assisted coding without monthly subscriptions. If you've ever wanted a coding assistant but couldn't justify $10–$20 a month, this guide is for you.

Written in plain English, "like a friend would," by **Asdale Dynamics, LLC** — the indie publisher behind _The Massive AI Manual_ and dylanasdale.github.io. Founded by Dylan Asdale, a registered nurse turned AI author in Indiana. No secrets, no API keys, no personal data required. Local-first, so your code stays on your computer.

## Who this is for

Anyone who wants AI help writing code without a recurring bill — students, hobbyist developers, small-business owners, and curious beginners. If you currently pay for a coding assistant or skip them altogether because of the cost, this manual shows you a free, local-first path.

## What's inside

**docs/** — four beginner guides in Markdown (3,157 words total):

- [ollama-setup.md](docs/ollama-setup.md) — Install Ollama, pull an open coding model, run it offline, and connect it to VS Code with the Continue extension.
- [free-tiers.md](docs/free-tiers.md) — Every genuine free AI coding option, what each one costs, where the limits are, and how to combine them.
- [prompt-setup.md](docs/prompt-setup.md) — Copy-paste prompt templates for explaining code, writing functions, fixing bugs, and refactoring — written for beginners.
- [printable-tool-list.md](docs/printable-tool-list.md) — A one-page printable tool list to tape by your desk.

**site/** — a static HTML version of the same manual. Open `site/index.html` in any browser; no server needed.

- [site/index.html](site/index.html) — landing page
- [site/ollama.html](site/ollama.html)
- [site/free-tiers.html](site/free-tiers.html)
- [site/prompt-setup.html](site/prompt-setup.html)
- [site/tool-list.html](site/tool-list.html)

## Usage

Read the Markdown guides in `docs/`, or open the static site in your browser:

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

Your first $0 AI coding setup, in three commands:

```bash
# Install Ollama (Linux/macOS; Windows users download from https://ollama.com/download)
curl -fsSL https://ollama.com/install.sh | sh

# Pull a free coding model (works offline after this)
ollama pull qwen2.5-coder:7b

# Try it out
ollama run qwen2.5-coder:7b
```

Then install [VS Code](https://code.visualstudio.com/) and the Continue extension to bring that model inside your editor. Full steps are in [docs/ollama-setup.md](docs/ollama-setup.md).

## Tests

This project has no build step. Verify everything offline with Node:

```bash
npm test
```

Tests check that the HTML pages and docs exist, internal links work, pages include required sections, the README has a Usage section with copy-paste commands, and the LICENSE uses the correct MIT copyright line.

## License

MIT License.

Copyright (c) 2026 Asdale Dynamics, LLC

See [LICENSE](LICENSE).

Credit Asdale Dynamics, LLC.
