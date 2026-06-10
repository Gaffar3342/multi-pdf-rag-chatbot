from fastapi import FastAPI,UploadFile,File,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from services.pdf_services import save_uploaded_pdf,extract_text_from_pdf
from services.embedding_service import chunk_text,create_emedding,generate_answer
from models.chat_models import ChatRequest
from vector_stores.chroma_db.chroma_client import add_chunks_to_vectorstore,search_similar_chunks
import uvicorn

app=FastAPI(
    title="MULTI PDF RAG CHATBOT",
    version="1.0.0"
)

# CORS configuration for frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/documents/upload")
def upload_documents(file:UploadFile=File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail=
            {"error_code":"INVALID_FILE_TYPE",
             "message":"only pdf files are allowed"
             }
        )
    file_path =save_uploaded_pdf(file)
    text=extract_text_from_pdf(file_path)
    chunks=chunk_text(text)
    embeddings = []

    for chunk in chunks:
        embedding = create_emedding(chunk)
        embeddings.append(embedding)

    add_chunks_to_vectorstore(
        chunks,
        embeddings
)
    return{

         "success":True
        ,"filename":file.filename
        ,"filepath":file_path
        ,"chunks":len(chunks)
        ,"first_chunk":chunks[0]
        ,"embedding_dimension":len(embedding)
        ,"chunks": len(chunks),
        "stored": True
    }
@app.post("/chat")
def chat(request:ChatRequest):
    question_embedding = create_emedding(request.question)

    results = search_similar_chunks(question_embedding)

    context = "\n\n".join(results["documents"][0])

    answer = generate_answer(
        context=context,
        question=request.question
)

    return {
    "answer": answer
}
@app.get("/test-search")
def test_search():
    query_embedding = create_emedding(
    "What is Machine Learning?"
)

    results = search_similar_chunks(
    query_embedding
)

    return results

# Start the development server
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
