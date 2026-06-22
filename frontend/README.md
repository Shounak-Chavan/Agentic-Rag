# KumbhSetu Frontend 🌐

This directory contains the user interface for KumbhSetu, a dual-chat AI Assistant designed for the **Nashik Kumbh Mela**.

## 🛠️ Technology Stack
* **Framework**: React 19 + TypeScript + Vite
* **Styling**: Tailwind CSS v4
* **State Management**: Custom React hook (`useChat`) synced with browser `localStorage`

## 🚀 Setup & Execution
1. Install npm dependencies:
   ```bash
   npm install
   ```
2. Run the frontend development server:
   ```bash
   npm run dev
   ```
   *(Requests to `/chat` will be automatically proxied to the backend at `http://127.0.0.1:8000` via the Vite proxy configuration)*

For more details on the system architecture and backend setup, please refer to the main [README.md](../README.md) in the project root directory.
