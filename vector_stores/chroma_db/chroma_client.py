import chromadb

client=chromadb.PersistentClient(path="vector_stores/chroma_db")

collection=client.get_or_create_collection(name="documents")

def add_chunks_to_vectorstore(
    chunks,embeddings
):
    ids=[f"chunk_{i}" for i in range(len(chunks))]

    collection.add(ids=ids,
                   documents=chunks,
                   embeddings=embeddings)


def search_similar_chunks(query_embedding):
    results=collection.query(
        query_embeddings=[query_embedding],
        n_results=3
    )


    return results