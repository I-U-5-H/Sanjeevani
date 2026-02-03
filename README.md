# Sanjeevani: Hyperlocal Emergency Response Network

> **Every Second Counts. Sanjeevani Saves.**

## 🚑 Problem Statement
In medical emergencies, the "Golden Hour" is critical. Traditional ambulances often suffer from traffic delays and logistical bottlenecks, leading to preventable loss of life. **Sanjeevani** bridges this gap by connecting patients with "Health Warriors"—trained locals equipped with transport—who can provide immediate first aid and rapid transport to the nearest hospital while the ambulance is en route.

## ✨ Features
- **🚨 Instant SOS**: One-tap emergency trigger broadcasting location to nearby Warriors.
- **📍 Real-Time Tracking**: Live tracking of the nearest responding Health Warrior.
- **🛡️ Warrior Dashboard**: Dedicated interface for volunteers to accept/reject missions and toggle active status.
- **🏥 Hyperlocal Response**: algorithmically finds the fastest route and closest responder.
- **🆔 ABHA Integration**: Seamless integration with Ayushman Bharat Health Account for instant medical history access.

## 🛠️ Technical Stack

### Backend
- **Framework**: Python FastAPI (High-performance, Async)
- **Real-Time**: Python-SocketIO (WebSocket/ASGI)
- **Database**: SQLite (Prototyping) with SQLAlchemy ORM
- **Validation**: Pydantic Models

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Maps**: Leaflet (react-leaflet)
- **State**: React Context API
- **Icons**: Lucide React

## 🚀 Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js & npm

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
# source venv/bin/activate

pip install fastapi uvicorn python-socketio sqlalchemy pydantic

# Run the server
uvicorn main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📸 Screenshots
*(Screenshots will be added here upon completion)*

---
*Built for the Future of Emergency Healthcare.*
