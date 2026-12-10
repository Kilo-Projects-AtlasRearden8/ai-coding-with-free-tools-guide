# Printable AI Coding Tool List

Print this page and keep it by your desk. It lists the free, local-first tools for AI-assisted coding without monthly subscriptions, what each one does, and the exact command to get started.

## Quick reference

| Tool | What it does | Cost | Get started |
|------|--------------|------|-------------|
| Ollama | Runs AI models locally on your computer | Free forever | `curl -fsSL https://ollama.com/install.sh \| sh` |
| Qwen2.5-Coder 7B | Strong open coding model for Ollama | Free forever | `ollama pull qwen2.5-coder:7b` |
| VS Code | Free code editor | Free | https://code.visualstudio.com/ |
| Continue | AI chat and autocomplete inside VS Code | Free | VS Code Extensions → search "Continue" |
| GitHub Copilot | In-editor AI with a free monthly tier | Free tier, then paid | VS Code Extensions → "GitHub Copilot" |
| Hugging Face Chat | Free web chat with open models | Free | https://huggingface.co/chat |

## Step-by-step: your first $0 AI coding setup

1. Install Ollama:
   - macOS/Windows: download from https://ollama.com/download
   - Linux: `curl -fsSL https://ollama.com/install.sh | sh`

2. Start Ollama and pull a coding model:
   ```bash
   ollama pull qwen2.5-coder:7b
   ```

3. Test it in the terminal:
   ```bash
   ollama run qwen2.5-coder:7b
   ```

4. Install VS Code from https://code.visualstudio.com/

5. Install the Continue extension in VS Code and point it at Ollama:
   ```json
   {
     "models": [
       {
         "title": "Ollama Qwen2.5-Coder 7B",
         "provider": "ollama",
         "model": "qwen2.5-coder:7b"
       }
     ]
   }
   ```

6. Open a code file, press Ctrl+L / Cmd+L, and ask for help.

## Cut this out and keep it

```
------------------------------------------------------------
FREE AI CODING TOOL LIST  (Asdale Dynamics, LLC)
------------------------------------------------------------

Local-first (always free, works offline):
  Ollama             https://ollama.com/download
  Model:             ollama pull qwen2.5-coder:7b
  Run:               ollama run qwen2.5-coder:7b
  VS Code            https://code.visualstudio.com/
  Continue extension (point at Ollama)

Free web options (limits apply, no install):
  Hugging Face Chat  https://huggingface.co/chat
  LMSYS Chatbot      https://chat.lmsys.org

Limited free tiers (then paid):
  GitHub Copilot     VS Code extension, free monthly tier
  Amazon Q Developer VS Code extension, free monthly tier

------------------------------------------------------------
Reminders: never paste secrets or API keys. Always read and
test AI-written code before running it. Education only.
------------------------------------------------------------
```

## Where to learn more

- [Install and run Ollama](ollama-setup.md)
- [Free AI coding tiers](free-tiers.md)
- [Prompt setup for AI coding help](prompt-setup.md)

---

Written in plain English by Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
