# Sahil Singh - AI Developer Portfolio

A minimal, AI-first developer portfolio powered by Retrieval-Augmented Generation (RAG). Instead of a traditional scrolling portfolio, recruiters can chat with an AI assistant that uses a retrieved knowledge base to answer questions about Sahil's background, skills, and projects.

## Architecture

- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **Backend:** Node.js, Express.js
- **AI/RAG Pipeline:** LangChain JS
- **Embeddings:** Hugging Face `Xenova/all-MiniLM-L6-v2` (runs locally via `@xenova/transformers`)
- **Vector Store:** Local JSON-backed `MemoryVectorStore`
- **LLM:** Groq API (`openai/gpt-oss-20b`)

## Features

- **Local Vector Indexing:** Fast, offline embedding generation. No paid embedding APIs or external vector databases required.
- **Streaming UI:** Progressive response rendering for low perceived latency.
- **Strict Factual Grounding:** System prompts strongly enforce that the AI only relies on the provided `/knowledge` markdown files and doesn't hallucinate experience.
- **Context-Aware Interactions:** Clicking a project seamlessly injects a prompt to the AI to describe the engineering decisions behind it.

## Environment Variables

Create a `.env` file at the root of the project with the following:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
CLIENT_URL=http://localhost:5173
```

## Setup & Commands

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Ingest Knowledge Base:**
   Whenever you update files in the `/knowledge` folder, regenerate the vector index:
   ```bash
   npm run ingest
   ```
   *(Note: The generated `vector_index.json` is safely committed to version control to drastically simplify deployment on ephemeral file systems without requiring native Python build tools or runtime embedding generation.)*

3. **Run Development Server:**
   This starts both the React frontend and Express backend concurrently.
   ```bash
   npm run dev
   ```

4. **Production Build (Frontend):**
   ```bash
   npm run build
   ```

## Managing Content

- **Resume:** Replace `client/public/Sahil_Resume.pdf` with your updated resume.
- **Screenshots:** Add project screenshots to `client/public/project-screenshots/`.
- **Knowledge Base:** Edit or add Markdown files in `/knowledge`. Remember to run `npm run ingest` after making any changes.

## Deployment Strategy

- **Frontend:** Deploy the `client/` folder to Vercel or Netlify.
- **Backend:** Deploy the `server/` folder to Render or Railway. 
- Set environment variables (`GROQ_API_KEY`, `CLIENT_URL`) in your backend deployment platform.
- Important: Update the fetch URL in `client/src/components/Chat.jsx` to point to your deployed backend API URL before building the frontend for production.
