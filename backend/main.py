from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

appointments = []

@app.get("/")
def home():
    return {
        "message": "2Care AI Backend Running Successfully"
    }

@app.get("/doctors")
def get_doctors():
    return {
        "doctors": [
            {
                "name": "Dr. Sharma",
                "specialization": "Cardiologist",
                "available": "5 PM"
            },
            {
                "name": "Dr. Priya",
                "specialization": "Dermatologist",
                "available": "6 PM"
            }
        ]
    }

@app.post("/book")
def book_appointment():
    appointment = {
        "doctor": "Dr. Sharma",
        "time": "5 PM",
        "status": "Booked"
    }

    appointments.append(appointment)

    return {
        "success": True,
        "appointment": appointment
    }

@app.get("/appointments")
def get_appointments():
    return {
        "appointments": appointments
    }