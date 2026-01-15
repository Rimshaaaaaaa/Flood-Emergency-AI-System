import torch
import json
from transformers import AutoTokenizer, AutoModelForSequenceClassification
from groq import Groq

MODEL_PATH = "model"

# Load label mapping
with open(f"{MODEL_PATH}/label_mapping.json", "r") as f:
    LABEL_MAP = json.load(f)

ID2LABEL = {v: k for k, v in LABEL_MAP.items()}

# Load tokenizer and model
tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)
model.eval()

# Groq client (API key must be in environment variable)
client = Groq()

# Relief camps
relief_camps = {
    "multan": {
        "camp": "Multan Government Relief Camp",
        "contact": "1122",
        "address": "Near Nishtar Hospital"
    },
    "sukkur": {
        "camp": "Sukkur Flood Relief Camp",
        "contact": "1020",
        "address": "Sukkur Bypass Road"
    },
    "lahore": {
        "camp": "Lahore Emergency Relief Center",
        "contact": "1122",
        "address": "Thokar Niaz Baig"
    }
}

urdu_city_map = {
    "ملتان": "multan",
    "سکھر": "sukkur",
    "لاہور": "lahore"
}

def extract_location(text):
    for ur, en in urdu_city_map.items():
        if ur in text:
            return en
    text = text.lower()
    for city in relief_camps:
        if city in text:
            return city
    return None

def predict_class(text):
    inputs = tokenizer(text, return_tensors="pt", truncation=True, padding=True)
    inputs = {k: v.to(device) for k, v in inputs.items()}

    with torch.no_grad():
        outputs = model(**inputs)
        probs = torch.softmax(outputs.logits, dim=1)

    pred_id = torch.argmax(probs, dim=1).item()
    confidence = probs.max().item()

    return ID2LABEL[pred_id], round(confidence * 100, 2)

def generate_response(text, category, location):
    camp_info = ""
    if location and location in relief_camps:
        c = relief_camps[location]
        camp_info = f"""
Nearest Relief Camp:
{c['camp']}
Contact: {c['contact']}
Address: {c['address']}
"""

    prompt = f"""
You are a flood emergency assistant for Pakistan.

Emergency Type: {category}
User Message:
{text}

{camp_info}

Give short, calm, actionable advice.
"""

    completion = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3
    )

    return completion.choices[0].message.content

def flood_ai_system(text):
    category, confidence = predict_class(text)
    location = extract_location(text)
    response = generate_response(text, category, location)

    return {
        "Predicted Category": category,
        "Confidence": confidence,
        "Detected Location": location or "Not provided",
        "AI Response": response
    }
