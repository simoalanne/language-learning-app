# 🌍 **Language Learning App**

App to practise and create words with up to 6 languages supported.

# 📌 Project Description

This app helps users expand their vocabulary across multiple languages. It's ideal for language learners who want customizable practise instead of being limited by what the app thinks they need to learn. Users can add new vocabulary seamlessly using AI for any topic they can think of.

## 📸 Screenshots

<div align="center"><br/>
    <img src="./screenshots/home-screen.png" alt="Home Page" width="600"/><br/>
    <em>Home Page</em>
</div><br/>

<div align="center"><br/>
    <img src="./screenshots/ai-vocabulary-generation.png" alt="Add Vocabulary with AI" width="600"/><br/>
    <em>Add Vocabulary with AI</em>
</div><br/>

<div align="center"><br/>
    <img src="./screenshots/matching-game.png" alt="Matching Game" width="600"/><br/>
    <em>Matching Game Mode</em>
</div><br/>

<div align="center"><br/>
    <img src="./screenshots/test-mode.png" alt="Test Mode" width="600"/><br/>
    <em>Test Mode</em>
</div><br/>

<div align="center"><br/>
    <img src="./screenshots/flashcards.png" alt="Flashcards Mode" width="600"/><br/>
    <em>Flashcards Mode</em>
</div><br/>

## 🌟 **Features**

- **AI-based vocabulary generation:** Users can create their own vocabulary to practise using an **LLM** or by themselves for full control.
- **Variety in learning modes:** From familiar **FlashCards** to **Matching Game** to just traditional **Test**, there is a mode that fits your way of learning the best.
- **Authentication**: Clerk-powered authentication with synced local user records.
- **Responsive Design**: Optimized for desktop and mobile devices.

---

## 🎯 **Tech Stack**

### Frontend:

- **React**
- **Material UI**
- **TanStack Query** + **better-rest client**

### Backend:

- **Bun** (`Bun.serve` serves the API and bundles the React app)
- **better-rest** (end-to-end typesafe HTTP API, types inferred from the server router)
- **AI SDK** (streamed structured output; OpenAI in production, Ollama locally)

### Database:

- **PostgreSQL**

---

## 🛠️ **Installation & Setup**

1. **Clone repository**

   ```bash
   git clone https://github.com/simoalanne/language-learning-app/
   cd language-learning-app
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Create `backend/.env`**

   ```bash
   # backend/.env
   DATABASE_URL="your postgres connection string"
   CLERK_SECRET_KEY="your Clerk secret key"
   # Inlined into the frontend bundle as well
   BUN_PUBLIC_CLERK_PUBLISHABLE_KEY="your Clerk publishable key"
   # Model id for the active provider: OpenAI when OPENAI_API_KEY is set, local Ollama otherwise.
   LLM_MODEL="qwen3.5:9b" # for prod any openai model, for dev any local model ollama can serve
   # Optional. Set to a positive number to enforce a per-user rolling 7-day quota.
   AI_GENERATION_LIMIT="25"
   # Production only (OpenAI)
   OPENAI_API_KEY="your OpenAI API key"
   # Optional, defaults to https://api.openai.com/v1
   OPENAI_BASE_URL="https://api.openai.com/v1"
   # Development only (Ollama). Optional, defaults to http://127.0.0.1:11434
   OLLAMA_BASE_URL="http://127.0.0.1:11434"
   ```

4. **Start a local model** (development uses [Ollama](https://ollama.com))

   ```bash
   ollama serve
   ollama pull qwen3.5:9b
   ```

5. **Run app locally with command**
   ```bash
   bun dev
   ```

## 🌐 **Deployment**

Deployed on Vercel as one project from the repository root (`vercel.json`):
`bun run build` bundles the frontend into `dist/`, served statically, and
`api/server.ts` runs the API as a Bun Function that `/api/*` is rewritten to.
Set the same variables as `backend/.env` in the Vercel project.

Deployed project can be checked out here: https://lang-app.simoalanne.com
