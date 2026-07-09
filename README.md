# VS Code Portfolio

A VS Code-inspired developer portfolio website, cloned from [hailong-portfolio.vercel.app](https://hailong-portfolio.vercel.app/). Built with React + Vite + Tailwind CSS.

## Features

- **VS Code UI** — Title bar, activity bar, file explorer sidebar, editor tabs, and interactive terminal
- **Multiple Panels** — Switch between Explorer, Git Logs, API Client, and AI Copilot via the activity bar
- **File System Navigation** — Expandable folder tree in the Explorer; click any file to open it as a tab
- **Editor Tabs** — Open multiple files side by side (tabs), close individual tabs
- **Interactive Terminal** — Type commands or use quick-action buttons (help, status, projects, skills, etc.)
- **Canvas Background** — Animated star particle effect
- **Portfolio Content** — Hero section, featured projects, technology arsenal, and contact action center

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Language | JavaScript (JSX) |
| Fonts | Inter (Google Fonts) |

## Project Structure

```
portfolio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                  # Entry point
    ├── App.jsx                   # Root layout + state management
    ├── index.css                 # Tailwind imports + global styles
    └── components/
        ├── CanvasBackground.jsx  # Star particle animation (canvas)
        ├── TitleBar.jsx          # Top bar: traffic lights, workspace name, contact/CV buttons
        ├── ActivityBar.jsx       # Left sidebar icons: Files, History, API, Copilot
        ├── Sidebar.jsx           # File explorer with collapsible folders
        ├── HistoryPanel.jsx      # Git logs / commit history sidebar
        ├── ApiClientPanel.jsx    # Postman-like API client sidebar
        ├── CopilotPanel.jsx      # AI assistant chat sidebar
        ├── Editor.jsx            # Tab bar + content area + terminal
        ├── Terminal.jsx          # Interactive shell with command input
        ├── MainContent.jsx       # README.md: hero, projects, skills, contact
        ├── SkillsContent.jsx     # SKILLS.md: technical stack & expertise
        └── XGeniBackend.jsx      # xgeni_backend.py: project detail view
```

## Component Architecture

```
App
├── CanvasBackground
├── TitleBar
└── MainArea (flex row)
    ├── ActivityBar
    ├── Sidebar Panel       ← changes based on active activity bar icon
    │   ├── Sidebar         (Files)
    │   ├── HistoryPanel    (History)
    │   ├── ApiClientPanel  (API / Contact)
    │   └── CopilotPanel    (Copilot)
    └── Editor
        ├── TabBar          ← multi-tab support
        ├── ContentArea     ← renders file-specific component
        └── Terminal
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

- **Content** — Edit files in `src/components/` to replace project data, skills, and personal info
- **Colors** — Modify Tailwind classes or update `index.css` for theme variables
- **Files** — Add new file entries in `Sidebar.jsx` and register corresponding components in `App.jsx`'s `fileContents` map
- **Terminal Commands** — Update `Terminal.jsx` to add real command handling

## Credits

- Original design by [Tran Hai Long](https://hailong-portfolio.vercel.app/)
- Built with React, Vite, and Tailwind CSS
