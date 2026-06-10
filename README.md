# Multi PDF RAG Chatbot

A full-stack **Retrieval-Augmented Generation (RAG)** application that lets you upload multiple PDF documents and chat with an AI about their contents.

## Features

- **PDF Upload** - Upload PDFs with drag and drop or a file picker
- **Text Extraction** - Extract text page by page with `pypdf`
- **Smart Chunking** - Split text into 500-character chunks with a 100-character overlap
- **Vector Storage** - Store embeddings persistently with ChromaDB
- **Semantic Search** - Find relevant content with OpenAI `text-embedding-3-small`
- **AI Answers** - Generate context-aware responses with GPT-4.1-mini
- **Modern Interface** - React, TypeScript, and Tailwind CSS frontend

## Architecture

```text
┌─────────────────┐     HTTP/REST      ┌──────────────────┐
│  React Frontend │ ◄────────────────► │  FastAPI Backend │
│  (Vite + TS)    │                    │  (Python)        │
└─────────────────┘                    └────────┬─────────┘
                                                │
                        ┌───────────────────────┼───────────────────────┐
                        ▼                       ▼                       ▼
                  ┌──────────┐           ┌────────────┐          ┌──────────┐
                  │ uploads/ │           │  ChromaDB  │          │  OpenAI  │
                  │  (PDF)   │           │  (Vectors) │          │   API    │
                  └──────────┘           └────────────┘          └──────────┘
```

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Backend** | FastAPI, Uvicorn, OpenAI SDK, ChromaDB, pypdf |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS 4, Zustand |
| **AI** | `text-embedding-3-small` for embeddings, `gpt-4.1-mini` for chat |

## Project Structure

```text
multi_pdf_rag_chatbot/
├── main.py                          # FastAPI application and endpoints
├── services/
│   ├── pdf_services.py              # PDF storage and text extraction
│   └── embedding_service.py         # Chunking, embeddings, and answer generation
├── models/
│   └── chat_models.py               # Pydantic models
├── vector_stores/chroma_db/
│   └── chroma_client.py             # ChromaDB client
├── uploads/                         # Uploaded PDF documents
├── frontend/                        # React interface
│   └── src/
│       ├── components/              # UI components
│       ├── context/                 # React context providers
│       ├── services/                # API services
│       └── store/                   # Zustand state management
└── requirements.txt
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/documents/upload` | Upload, chunk, embed, and store a PDF in the vector database |
| `POST` | `/chat` | Retrieve relevant chunks and generate an AI answer |
| `GET` | `/test-search` | Test vector similarity search |

## Installation

### Prerequisites

- Python 3.11+
- Node.js 18+
- An OpenAI API key

### 1. Backend

```bash
# Create a virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Add your OPENAI_API_KEY to the .env file

# Start the server
python main.py
```

The backend runs at `http://localhost:8000`.

### 2. Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local

# Start the development server
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Usage

1. Start the backend and frontend servers.
2. Upload a PDF from the **Upload** tab.
3. Open the **Chat** tab after the upload completes.
4. Ask questions about the PDF content.

## RAG Flow

1. **Upload** - Save the PDF and extract its text.
2. **Chunk** - Split the text into 500-character sections.
3. **Embed** - Convert each chunk into an OpenAI embedding.
4. **Store** - Save the vectors in ChromaDB.
5. **Query** - Convert the user's question into an embedding.
6. **Retrieve** - Find the three most similar chunks.
7. **Answer** - Generate a response using the retrieved context.

## License

This project was developed for educational purposes.
