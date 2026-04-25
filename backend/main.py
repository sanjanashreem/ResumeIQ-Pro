from fastapi import FastAPI, UploadFile, File
from pypdf import PdfReader
import io
import uvicorn
import time
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "AI Brain is Online"}

@app.post("/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    content = await file.read()
    pdf = PdfReader(io.BytesIO(content))
    text = ""
    for page in pdf.pages:
        text += page.extract_text()
    
    # Mock AI response
    time.sleep(2)
    return {
        "ats_score": 78,
        "impact_score": 62,
        "jd_match": 85,
        "hire_probability": 70,
        "strengths": ["Strong React stack", "Clear internship data", "Good project structure"],
        "gaps": ["Missing Docker", "Needs more metrics", "Azure details sparse"],
        "verdict": "Solid resume. Add more metrics to hit 90+."
    }

if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
