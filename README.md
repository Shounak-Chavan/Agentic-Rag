# KumbhSetu

> An intelligent AI assistant for the Nashik Kumbh Mela — built to serve pilgrims and administrators with real-time information on facilities, events, routes, transport, and grievance resolution.

---

## Overview

KumbhSetu is a dual-chat AI assistant powered by an **Agentic RAG** (Retrieval-Augmented Generation) pipeline. It combines hybrid semantic search, live web retrieval, and multi-turn session memory to deliver accurate, context-aware responses at scale.

**Key capabilities:**
- Real-time answers on pilgrim facilities, event schedules, and transport routes
- Hybrid dense + sparse retrieval with cross-encoder reranking for high-precision results
- Live web search integration for up-to-the-minute updates
- Automated answer validation with self-correction loop
- Persistent session memory across multi-turn conversations

---

## Core Components

| Component | Role |
|---|---|
| **ReAct Orchestrator** | Routes queries to the appropriate tool(s); supports concurrent tool execution |
| **Hybrid RAG Pipeline** | Combines dense vector search (Qdrant) with BM25 sparse retrieval, reranked by CrossEncoder |
| **Live Web Search** | Handles real-time queries — weather, live announcements, breaking updates — via DuckDuckGo |
| **Answer Grader** | LLM-based validator that triggers a single-retry correction loop if output quality is insufficient |
| **Session Memory** | LangGraph `MemorySaver` preserves conversation context across multi-turn threads |

---

## Technology Stack

### Backend

| Layer | Technology |
|---|---|
| Framework | FastAPI (Python 3.13) |
| Orchestration | LangGraph + LangChain |
| Vector Database | Qdrant (Hybrid Dense + Sparse BM25) |
| Embeddings | SentenceTransformers — `all-MiniLM-L6-v2` |
| Reranker | CrossEncoder — `ms-marco-MiniLM-L-6-v2` |
| Inference | Groq — `qwen/qwen3-32b` |

### Frontend

| Layer | Technology |
|---|---|
| Core | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| State | Custom `useChat` hook synced with `localStorage` |
| UI | Custom inline SVGs with glassmorphism and motion keyframes |

---

## Getting Started

### Prerequisites

- Python 3.13+
- Node.js 18+
- A running [Qdrant](https://qdrant.tech/) instance (default: `localhost:6333`)
- A valid [Groq](https://console.groq.com/) API key

---

### Backend Setup

```bash
# 1. Navigate to the backend directory
cd ChatBot

# 2. Create and activate a virtual environment
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS / Linux

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment variables (see below)
cp .env.example .env

# 5. Start the development server
uvicorn app.main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

---

### Frontend Setup

```bash
# 1. Navigate to the frontend directory
cd ../frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`. All `/chat` requests are automatically proxied to the FastAPI backend via the Vite proxy configuration — no additional setup required.

---

## Environment Variables

Create a `.env` file in the `ChatBot` directory with the following keys:

```env
# Groq Inference
GROQ_API_KEY=your_groq_api_key_here

# Qdrant Vector Database
QDRANT_HOST=localhost
QDRANT_PORT=6333
```

| Variable | Description | Default |
|---|---|---|
| `GROQ_API_KEY` | API key for Groq inference | — |
| `QDRANT_HOST` | Hostname of the Qdrant instance | `localhost` |
| `QDRANT_PORT` | Port of the Qdrant instance | `6333` |