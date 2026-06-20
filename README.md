# 📁 CLI File Manager

A command-line file manager built with **pure Node.js** — no external dependencies.

## ✨ Features

- 📝 Create text files with custom content
- 📖 Read and display file contents
- 📋 List all files in the directory
- 🗑️ Delete files
- 📊 View file statistics (size, dates)
- 💻 Display system information (OS, CPU, RAM)

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Modules:** `fs.promises`, `path`, `os`, `process`
- **Dependencies:** None — 100% built-in Node.js modules

## 🚀 Usage

```bash
# Create a file
node p1-file-manager.js create "myfile" "Hello World"

# Read a file
node p1-file-manager.js read "myfile"

# List all files
node p1-file-manager.js list

# View file stats
node p1-file-manager.js stats "myfile"

# Delete a file
node p1-file-manager.js delete "myfile"

# System info
node p1-file-manager.js info
```

## 🧠 Concepts Used

| Concept | Where Used |
|---|---|
| `fs.promises` (async) | File read/write/delete/stat |
| `path.join()` | Safe cross-platform file paths |
| `os` module | System information |
| `process.argv` | CLI argument parsing |
| Classes | FileManager class |
| async/await | All file operations |

## 📄 License

MIT
