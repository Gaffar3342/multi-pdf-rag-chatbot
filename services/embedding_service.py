from openai import OpenAI
import os
from dotenv import load_dotenv
from models.chat_models import ChatRequest
load_dotenv()
def chunk_text(
    text:str,
    chunk_size:int=500,
    overlap:int=100
):
    chunks=[]
    start=0
    while start<len(text):
        end=start+chunk_size
        chunk=text[start:end]
        chunks.append(chunk)
        start+=chunk_size-overlap

    return chunks

client=OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
def create_emedding(text:str):
    response=client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )

    return response.data[0].embedding

def generate_answer(context,question):
    response=client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[{
            "role":"system","content":"Answer only using the provied context."

        },{"role":"user","content":f"""

           Context:{context}
           Question:
           {question}
           """}]
    )
    return response.choices[0].message.content