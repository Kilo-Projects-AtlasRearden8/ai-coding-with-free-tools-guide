# Run AI Coding Models Locally with Ollama

If you want AI help writing code without a monthly subscription, Ollama is the best place to start. Ollama lets you download and run open AI models on your own computer. Once a model is downloaded, it works offline. No account, no credit card, and no recurring bill.

This guide walks you through installing Ollama, picking a coding model, running it, and connecting it to your editor. It is written for beginners: no command-line experience required.

## What Ollama is

Ollama is a free, open-source application that runs large language models locally on your Mac, Windows, or Linux machine. Think of it like a personal copy of an AI assistant that lives on your computer instead of on a company's server.

When you ask Ollama a question, your computer does the thinking. Your code never leaves your machine, which makes Ollama a good fit for private projects, work code, or anything you do not want to upload to the cloud.

## Step 1: Install Ollama

### On macOS

1. Go to https://ollama.com/download
2. Download the macOS app.
3. Open the downloaded file and drag Ollama into your Applications folder.
4. Open Ollama from your Applications folder.
5. Ollama adds a small icon to your menu bar. When the icon is present, Ollama is running.

### On Windows

1. Go to https://ollama.com/download
2. Download the Windows installer.
3. Run the installer and follow the prompts.
4. After installation, Ollama runs in the background. You will see an Ollama icon in your system tray.

### On Linux

Open a terminal and run:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Then start the Ollama service:

```bash
systemctl --user start ollama
```

If you want Ollama to start automatically when you log in:

```bash
systemctl --user enable ollama
```

## Step 2: Verify Ollama is running

Open a terminal (Terminal on macOS, Command Prompt or PowerShell on Windows, any terminal on Linux) and run:

```bash
ollama --version
```

You should see a version number, like `ollama version is 0.5.7`. If you see "command not found," Ollama may not be installed or your terminal may need to be restarted.

Next, confirm the Ollama service is reachable:

```bash
curl http://localhost:11434/api/tags
```

You should see a JSON response listing available models. If you just installed Ollama, the list will probably be empty.

## Step 3: Download your first coding model

Ollama works with many models. For coding help, we recommend starting with one of these:

| Model | Command | Best for | Approximate download |
|-------|---------|----------|----------------------|
| Qwen2.5-Coder 3B | `ollama pull qwen2.5-coder:3b` | Beginner coding questions, small scripts | ~1.8 GB |
| Qwen2.5-Coder 7B | `ollama pull qwen2.5-coder:7b` | Stronger code writing and debugging | ~4.4 GB |
| DeepSeek-Coder 6.7B | `ollama pull deepseek-coder:6.7b` | General coding help | ~3.8 GB |
| CodeLlama 7B | `ollama pull codellama:7b` | Reading and explaining existing code | ~3.8 GB |

Pick one and run its pull command. For example:

```bash
ollama pull qwen2.5-coder:7b
```

The download takes a few minutes depending on your internet speed. Once it finishes, the model stays on your computer. You do not need to download it again.

## Step 4: Try the model in the terminal

You can chat with your model directly from the terminal:

```bash
ollama run qwen2.5-coder:7b
```

Type a coding question, like:

```
Write a Python script that reads a CSV file of expenses and prints the total.
```

Press Enter. The model streams its answer to your terminal. Type `/bye` to exit.

## Step 5: Connect Ollama to your code editor

Running Ollama in the terminal is useful, but the real productivity gain comes from having AI suggestions inside your editor. The most beginner-friendly setup is VS Code with the Continue extension.

### Install VS Code

If you do not already have it, download Visual Studio Code from https://code.visualstudio.com/. It is free.

### Install the Continue extension

1. Open VS Code.
2. Click the Extensions icon on the left sidebar (or press Ctrl+Shift+X / Cmd+Shift+X).
3. Search for "Continue".
4. Click Install on the Continue extension by ContinueDev.

### Configure Continue to use Ollama

1. In VS Code, open the Continue sidebar by clicking the Continue icon.
2. Click the settings icon in the Continue panel, or open `~/.continue/config.json`.
3. Replace the configuration with this minimal setup:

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

4. Save the file.

Now open any code file, highlight some code, and press Ctrl+L / Cmd+L to open the Continue chat panel. Ask it to explain the code, write a function, or fix a bug. The request goes to Ollama on your computer, and the answer appears inside VS Code.

You can also install the Ollama VS Code extension directly from the Extensions marketplace if you prefer a simpler, chat-only experience.

## Step 6: Use Ollama offline

Once you have pulled a model, disconnect your internet and try:

```bash
ollama run qwen2.5-coder:7b
```

It still works. Your coding assistant is now fully local.

## Tips for beginners

- Start with the 3B model if your computer has 8 GB of RAM. Move to 7B if you have 16 GB or more.
- The first response after starting Ollama may be slow while the model loads into memory. Subsequent answers are faster.
- Close other heavy applications (web browsers with many tabs, video editors) while running a 7B model to keep your computer responsive.
- Ollama models are updated regularly. Run `ollama pull qwen2.5-coder:7b` again to download a newer version.

## What to read next

- [Free AI coding tiers and how to combine them](free-tiers.md)
- [Prompt setup for AI coding help](prompt-setup.md)
- [Printable tool list](printable-tool-list.md)

---

Written in plain English by Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
