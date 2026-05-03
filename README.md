# CodePilot AI

CodePilot AI is a premium frontend-only AI code editor experience inspired by modern IDEs like VS Code. It combines a landing page and a full interactive editor workspace with smooth animations, responsive behavior, and professional UI polish.

## Highlights

- Multi-tab Monaco code editor with syntax highlighting
- Expandable file explorer with nested directories
- Drag-and-drop file and folder management
- Resizable IDE panel system
- Mock AI assistant panel with contextual responses
- Output console with simulated logs, output, and errors
- Dark and light theme switching
- Keyboard shortcuts modal and shortcut support
- Responsive layout for desktop and mobile
- Startup-style landing page connected to the editor route

## Demo Architecture

- Landing page route: `/`
- Editor route: `/editor`
- No backend required
- AI/chat and execution behavior are mock/static for UI simulation

## Tech Stack

- React 18
- TypeScript
- Vite 6
- Tailwind CSS 4
- Monaco Editor (`@monaco-editor/react`)
- Motion (`motion`)
- React Router 7
- React Resizable Panels
- Lucide Icons
- React DnD (included in dependencies)

## Project Structure

```text
src/
  app/
    App.tsx
    pages/
      LandingPage.tsx
      EditorPage.tsx
    components/
      TopBar.tsx
      ActivityBar.tsx
      FileExplorer.tsx
      CodeEditor.tsx
      AIChat.tsx
      Console.tsx
      StatusBar.tsx
      KeyboardShortcutsModal.tsx
      ui/
    data/
      mockData.ts
    utils/
      themeConfig.ts
      fileTree.ts
```

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

## Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build production assets

## Core UI Features

### Editor Experience

- Monaco-based editing with tab switching
- Active file management and tab close actions
- Keyboard-centric workflow support

### File Explorer

- Recursive tree rendering for files and folders
- Expand/collapse directory behavior
- Drag-and-drop move operations
- Active file highlighting

### AI Assistant

- Chat layout with user and assistant bubbles
- Mock responses for explain/fix/improve flows
- Typing indicators and polished message rendering

### Console

- Scrollable logs panel
- Simulated run/output/error messages
- Additional terminal/problems/debug tabs

### UX and Design

- Dark/light themes
- Premium motion transitions and micro-interactions
- Responsive adaptive layout for smaller devices
- Professional landing page with CTA to editor

## Keyboard Shortcuts (Current)

- `Ctrl + /` -> Open/close shortcuts modal
- `Ctrl + Shift + E` -> Explorer view
- `Ctrl + Shift + F` -> Search view
- `Ctrl + Shift + G` -> Source Control view
- `Ctrl + Shift + X` -> Extensions view
- `Ctrl + Alt + N` -> Run mock execution
- `Ctrl + J` -> Toggle theme

## Performance Notes

- Route-level code splitting is enabled for landing and editor pages
- UI is optimized for fast first load and smooth transitions

## Roadmap

- Richer command palette workflows
- Persistent workspace state (local storage)
- More advanced mock debugging simulations
- Optional backend integration hooks for real AI and execution

## License

No license file has been added yet. Add a `LICENSE` file if you plan to distribute publicly.
# Codepilot
