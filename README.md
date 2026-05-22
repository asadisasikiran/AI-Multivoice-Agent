# 2Care AI Voice Agent

Real-Time Multilingual Clinical Appointment Assistant powered by React, FastAPI, and AI Voice Interaction.

---

# Project Overview

2Care AI Voice Agent is an intelligent healthcare appointment assistant designed to simulate real-world AI-powered patient interactions.

The system supports:

- Real-time voice conversations
- Multilingual interaction
- Smart appointment booking
- Appointment rescheduling & cancellation
- AI reasoning traces
- Patient memory awareness
- Dynamic doctor availability
- Outbound reminder campaigns

This project demonstrates an AI-driven healthcare workflow with modern frontend and backend technologies.

---

# Features

## AI Voice Interaction
- Real-time microphone input
- Speech-to-text recognition
- AI voice responses
- Listening animation

## Multilingual Support
- English
- Hindi
- Tamil

## Smart Appointment Management
- Appointment booking
- Rescheduling
- Cancellation
- Conflict handling
- Alternative slot suggestions

## AI Memory & Context
- Returning patient detection
- Appointment history
- Preferred language tracking

## Dynamic Backend APIs
- Doctor availability API
- Appointment booking API
- AI response simulation

## AI Reasoning Trace
- Intent detection
- Specialist identification
- Availability checking
- Conflict resolution reasoning

---

# Tech Stack

## Frontend
- React
- TypeScript
- Framer Motion
- Axios
- CSS3

## Backend
- FastAPI
- Python
- Uvicorn

## AI & Voice
- Browser Speech Recognition API
- Speech Synthesis API

---

# Project Structure

2care-ai-assignment/

├── backend/

│ ├── main.py

│ └── venv/

├── frontend/

│ ├── src/

│ ├── public/

│ └── package.json

├── architecture.png

└── README.md

---

# API Endpoints

## Root Endpoint

GET /

Returns backend status.

---

## Doctors Endpoint

GET /doctors

Returns available doctors and slots.

---

## Booking Endpoint

POST /book

Simulates appointment booking.

---

# Installation & Setup

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install fastapi uvicorn python-multipart websockets pydantic langdetect groq

uvicorn main:app --reload
```

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# AI Workflow

1. Patient starts voice conversation
2. Speech recognition converts voice to text
3. AI processes appointment request
4. Backend checks doctor availability
5. AI suggests appointment slot
6. Booking confirmation generated
7. Voice response returned to patient

---

# System Highlights

- Real-time conversational AI simulation
- Responsive healthcare UI
- Voice-enabled interactions
- Dynamic API integration
- Modern AI assistant experience
- Agentic reasoning visibility

---

# Future Improvements

- Database integration
- Real AI LLM integration
- Authentication system
- WhatsApp/SMS reminders
- Video consultation support
- Cloud deployment

---

# Author

Sasi Kiran Asadi

---

# Demo Ready Features

- Voice Recognition
- AI Voice Reply
- Smart Scheduling
- Appointment Lifecycle
- Memory Awareness
- Reasoning Trace
- Multilingual Support
