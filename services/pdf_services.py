import shutil
from pathlib import Path
from fastapi import UploadFile
from pypdf import PdfReader

UPLOAD_DIR=Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

def save_uploaded_pdf(file:UploadFile)->str:
    file_path=UPLOAD_DIR/file.filename

    with open(file_path,"wb")as buffer:
        shutil.copyfileobj(file.file,buffer)
    return str(file_path)

def extract_text_from_pdf(file_path:str)->str:
    reader=PdfReader(file_path)
    full_text=""

    for page in reader.pages:
        text=page.extract_text()
        if text:
            full_text+=text+"\n"
    return full_text
