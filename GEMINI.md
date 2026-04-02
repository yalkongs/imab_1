# GEMINI.md

This file provides foundational instructions and project context for Gemini CLI when operating within the `imab_1` (iMAgentBanking / zb-m) repository.

## Project Overview

**iMAgentBanking (zb-m)** is an AI-powered financial assistant demo application for iM Bank. It re-imagines traditional banking interfaces through a **messenger-style UI** where accounts are treated as "chat rooms" (similar to KakaoTalk or Telegram).

### Core Features:
- **Messenger UI:** Account list screens lead to individual "account rooms" where transactions appear as message bubbles.
- **AI Financial Assistant:** Natural language processing for balance inquiries, transfers, spending analysis, and product recommendations using Claude (anthropic-ai).
- **Voice Mode:** Full-screen voice interaction using OpenAI Whisper for STT and Web Speech API for TTS.
- **Working Memory Model:** A hybrid architecture where the System Prompt is dynamically updated with the current GUI context (`[CURRENT_VIEW]`) while maintaining a linear chat history.
- **Real-time Notifications:** WebSocket-based alerts for transactions, financial moments (salary, bills), and transfer confirmations.
- **AI Savings Advisor:** Analyzes spending patterns to suggest savings goals and compare banking products.

### Tech Stack:
- **Frontend:** React, Vite, Vanilla CSS (Custom Properties based Design System), Web Speech API.
- **Backend:** Node.js (ESM), Express, WebSocket (`ws`), Server-Sent Events (SSE) for streaming, Claude API, OpenAI Whisper API.
- **Storage/Infrastructure:** Vercel Blob (Chat Archiving), Railway (Backend Deployment), Vercel (Frontend Deployment).

---

## Development Workflow

### Commands

#### Backend (`/backend`)
- **Start Development Server:** `npm run dev` (uses `node --watch`, port 3001)
- **Start Production Server:** `npm start`
- **Run Tests:** `npm test` (uses `vitest`)
- **Reset Mock Data:** `POST /api/reset-mock` (Initializes accounts, transactions, and aliases)

#### Frontend (`/frontend`)
- **Start Vite Dev Server:** `npm run dev` (port 5173)
- **Build for Production:** `npm run build`
- **Preview Build:** `npm run preview`

### Environment Variables

#### Backend (`backend/.env`)
- `ANTHROPIC_API_KEY`: Required for Claude (chat, tools, insights).
- `OPENAI_API_KEY`: Required for Whisper (voice recognition).
- `BLOB_READ_WRITE_TOKEN`: Optional, for Vercel Blob chat archiving.
- `PORT`: Default is 3001.

#### Frontend (`frontend/.env.local`)
- `VITE_API_URL`: Backend REST URL.
- `VITE_WS_URL`: Backend WebSocket URL.

---

## Architecture & Conventions

### Working Memory Model (GUI-Chat Integration)
The app uses a "Working Memory" approach to bridge the gap between hierarchical GUI and linear Chat:
- **Long-term Memory:** The `messages` array (persisted throughout the session).
- **Working Memory:** The `[CURRENT_VIEW]` block in the System Prompt, updated whenever the user navigates in the GUI.
- **Consequence:** AI can reference "this account" or "the transaction I'm looking at" based on the injected context.

### Tool Use & UI Cards
The backend uses Claude's tool-calling capabilities. Some tools are mapped to specific UI cards:
1. **Tool Definition:** Defined in `backend/src/tools.js`.
2. **Tool Routing:** Managed in `backend/src/server.js` via `UI_CARD_TOOLS`.
3. **Frontend Dispatch:** `frontend/src/components/Message.jsx` renders the appropriate card based on `cardType`.

### Design System (See `DESIGN.md`)
- **Accent Color:** `--accent: #00C9A7` (iM Bank Green).
- **Theme:** Dark mode only (`--bg-primary: #0D0F1A`).
- **Icons:** Inline SVG only. **NO EMOJIS** for UI elements (use `TYPE_CONFIG` in components).
- **Typography:** Pretendard font family.

### Coding Standards
- **ESM:** The backend uses ES Modules (`import/export`). Do not use `require()`.
- **Surgical Edits:** When modifying cards, ensure the `Message.jsx` mapping is preserved.
- **Mock Data:** Centralized in `backend/src/mockData.js`. Modify this file to change account/transaction seeds.
- **Persistence:** Client-side state (session ID, onboarding) is stored in `localStorage`.

---

## Deployment & Maintenance

- **Backend (Railway):** Uses `railway.toml`. Note: Free plan sleeps after 15 mins. Use `/api/proactive` ping every 20 mins to keep warm.
- **Frontend (Vercel):** Uses `vercel.json` for SPA rewrites.
- **Chat Archiving:** If `BLOB_READ_WRITE_TOKEN` is present, conversations are archived to Vercel Blob under `archive/{date}/{sessionId}/`.

---

## Key Files
- `CLAUDE.md`: Quick reference for commands and architecture.
- `DESIGN.md`: Detailed UI/UX specs and color tokens.
- `backend/src/server.js`: Main entry point, prompt building, and SSE logic.
- `backend/src/tools.js`: Tool definitions and handlers.
- `frontend/src/App.jsx`: Main frontend logic, SSE parsing, and state management.
- `frontend/src/components/Message.jsx`: Card dispatcher.
