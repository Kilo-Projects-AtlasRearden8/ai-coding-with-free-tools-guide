# Prompt Setup for AI Coding Help

A good prompt is the difference between an AI that writes useful code and one that invents fake libraries. This guide shows beginner-friendly prompt patterns for AI coding, how to give the AI context about your project, and how to save prompts so you can reuse them.

All examples here work with local models like Ollama as well as web-based assistants.

## The anatomy of a coding prompt

Every coding prompt should answer four questions:

1. **What language or tool?** (Python, JavaScript, HTML, Bash, etc.)
2. **What should the code do?** (The specific task)
3. **What constraints matter?** (No external libraries, must run offline, beginner-friendly, etc.)
4. **What should the output look like?** (A full script, a function, an explanation, or terminal commands)

### Bad prompt

```
Write me some code to track expenses.
```

This is too vague. The AI does not know the language, where the data lives, or what "track" means.

### Good prompt

```
Write a Python script that reads a CSV file named expenses.csv with columns date, category, and amount. Print the total amount per category. Use only the Python standard library (no pandas). Add comments explaining each step. Assume the file is in the same folder as the script.
```

This gives the AI language, task, constraints, and output format.

## Copy-paste prompt templates

### Explain code

```
Explain this code line by line in plain English. Assume I am a beginner. Define any technical terms the first time you use them.

[PASTE YOUR CODE HERE]
```

### Write a function

```
Write a [language] function that [what it does]. Requirements:
- Use only [standard library / no external packages]
- Handle errors gracefully (for example, missing files or bad input)
- Include a short usage example
- Add comments for each step

Context: [describe your project in one sentence]
```

### Fix a bug

```
This [language] code is supposed to [expected behavior], but instead it [actual behavior] with this error:

[PASTE ERROR MESSAGE]

Here is the code:

[PASTE YOUR CODE HERE]

Suggest a fix and explain what caused the bug.
```

### Refactor for readability

```
Refactor this code to be easier for a beginner to read. Use clear variable names, break long functions into smaller ones, and add comments. Keep the behavior exactly the same.

[PASTE YOUR CODE HERE]
```

### Turn a task into terminal commands

```
I want to [describe goal, e.g., rename all .jpg files to .png in the current folder]. Give me the exact terminal commands for [macOS/Linux/Windows], explain what each command does, and tell me how to undo it if something goes wrong.
```

## Give the AI context about your project

Local models do not know your codebase unless you tell them. Before asking for help, paste:

- The folder structure (you can copy the output of `ls` or `dir`)
- The contents of the file you are editing
- Any error messages you are seeing
- What you have already tried

Example:

```
My project is a small Python budget tracker. Folder structure:

budget_tracker/
  main.py
  data/
    expenses.csv

main.py currently reads expenses.csv and prints totals. I want to add a feature that exports a monthly summary to a new CSV file. Here is main.py:

[PASTE main.py]

Suggest code to add to main.py and show me where to insert it.
```

## Working with local models (Ollama)

Local models are smaller than the biggest cloud models, so they need clearer, more specific prompts. Tips:

- Be explicit about the language and libraries.
- Ask for one thing at a time instead of a whole application.
- If the answer is cut off, ask "continue from where you left off."
- Ask the model to show its reasoning step by step: "Think through this step by step before writing code."

## Saving and reusing prompts

Create a `prompts/` folder in your projects and save plain-text files with your best prompts:

```
prompts/
  explain-code.txt
  write-function.txt
  fix-bug.txt
```

Open the file, copy the template, paste your code or error, and send it to the AI. This saves retyping and gives consistent results.

### Example: prompts/explain-code.txt

```
Explain this code line by line in plain English for a beginner. Define technical terms the first time you use them. If anything is unclear or potentially unsafe, flag it.

[CODE]
```

## Printable cheat sheet

Keep this next to your computer:

| Situation | Prompt pattern |
|-----------|----------------|
| I don't understand code | "Explain this line by line for a beginner" |
| I need a new feature | "Write a Python function that..." + constraints |
| I got an error | Paste error + code + "Suggest a fix" |
| Code is messy | "Refactor for readability, keep behavior the same" |
| I need terminal steps | "Give exact commands and how to undo" |

## Safety reminders

- Never paste passwords, API keys, or personal data into any AI, local or cloud. Local models keep data on your machine, but it is still a good habit to scrub secrets first.
- AI-written code can contain bugs or security issues. Always read and test code before running it, especially if it handles files, network access, or money.
- This guide is education only. It is not professional software engineering advice.

## What to read next

- [Free AI coding tiers and how to combine them](free-tiers.md)
- [Printable tool list](printable-tool-list.md)

---

Written in plain English by Asdale Dynamics, LLC. Credit Asdale Dynamics, LLC.
