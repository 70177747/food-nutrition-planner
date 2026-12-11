from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="NutriMate AI Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    allergies: list[str] = []


@app.get("/health")
def health():
    return {"status": "ok", "service": "nutrimate-ai-backend"}


@app.post("/api/nutritionist")
def nutritionist_chat(payload: ChatRequest):
    q = payload.message.lower()
    if any(word in q for word in ["pregnan", "disease", "eating disorder", "medication"]):
        return {
            "reply": "Please consult a qualified healthcare professional or registered dietitian for medical or condition-specific dietary guidance."
        }
    allergy_note = f" (Excluding allergens: {', '.join(payload.allergies)}.)" if payload.allergies else ""
    return {
        "reply": f"Focus on balanced whole foods such as whole wheat chapati, daal, chana, lean protein, and fresh vegetables. All nutrition figures are estimates.{allergy_note}"
    }
