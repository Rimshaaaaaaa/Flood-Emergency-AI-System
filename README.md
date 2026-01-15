# 🌊 Flood Emergency AI System

An AI-powered disaster response system that classifies flood emergency messages, detects urgency, and visualizes live user locations on an interactive map.

This project is designed for **real-time flood emergency assistance** and demonstrates the integration of **NLP, AI inference, geolocation, and modern UI design**.

---

## 🚀 Key Features

- 🤖 AI-based emergency classification (NLP)
- 🌍 Live GPS location detection from browser
- 🗺️ Interactive map visualization
- 🌐 Supports English & Urdu messages
- 🎨 Dark, 3D, colorful professional UI
- ⚡ Real-time backend–frontend communication

---

## 🧠 Emergency Categories

- **TRAPPED** – People stuck in flood water
- **FOOD_WATER** – Need food or clean water
- **MEDICAL** – Injuries or medical emergencies
- **GENERAL_INFO** – Non-urgent flood information

---

## 🛠 Tech Stack

### Backend
- Python
- Flask
- PyTorch
- HuggingFace Transformers
- Groq LLM API

### Frontend
- React.js (CDN, no build tools)
- Vanilla JavaScript
- CSS (Dark 3D UI)
- Leaflet.js (Maps & location)

---

## 📂 Project Structure

FloodProject/
│
├── backend/
│ ├── app.py
│ ├── flood_model.py
│ ├── model/
│ ├── requirements.txt
│
├── frontend/
│ ├── index.html
│ ├── app.js
│ ├── styles.css
│
├── README.md
├── LICENSE
└── .gitignore



---

## ⚙️ Installation & Setup

### 1️⃣ Backend Setup

```bash
cd backend
pip install -r requirements.txt
python app.py


Backend will run at:
http://127.0.0.1:5000


Frontend Setup
```bash
cd frontend
npm run dev

🗺️ Live Location Feature

Browser requests user permission
Latitude & longitude are captured
Location is sent to backend
Displayed on interactive map
No personal data is stored.

📡 API Endpoint
POST /predict
📡 API Endpoint
{
  "message": "We are trapped in flood water",
  "location": {
    "lat": 30.1575,
    "lng": 71.5249
  }
}
Response
{
  "Predicted Category": "TRAPPED",
  "Confidence": 96.2,
  "Detected Location": "multan",
  "AI Response": "Stay calm and move to higher ground...",
  "Live Location": {
    "lat": 30.1575,
    "lng": 71.5249
  }
}

🎯 Use Cases

Disaster response coordination
Emergency helpline support
Flood risk monitoring
AI-assisted rescue prioritization

📌 Future Improvements

Admin dashboard for authorities
SMS / WhatsApp alerts
Cloud deployment
Mobile app (PWA)



