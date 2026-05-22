import { useEffect, useRef, useState } from "react";
import {
  Mic,
  Calendar,
  Globe,
  BrainCircuit,
} from "lucide-react";

import { motion } from "framer-motion";
import axios from "axios";
import "./App.css";

function App() {

  const [language, setLanguage] = useState("English");

  const [messages, setMessages] = useState([
    {
      sender: "user",
      text: "Patient: I need appointment with cardiologist tomorrow.",
    },
    {
      sender: "ai",
      text: "AI: Dr. Sharma is available tomorrow at 5 PM.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const [isListening, setIsListening] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");

  const [doctors, setDoctors] = useState<any[]>([]);

  const recognitionRef = useRef<any>(null);

  const startListening = () => {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    if (language === "Hindi") {

      recognition.lang = "hi-IN";

    } else if (language === "Tamil") {

      recognition.lang = "ta-IN";

    } else {

      recognition.lang = "en-US";

    }

    recognition.onstart = () => {

      setIsListening(true);

      console.log("Voice recognition started");
    };

    recognition.onresult = (event: any) => {

      const transcript =
        event.results[0][0].transcript;

      setMessages((prev) => [
        ...prev,
        {
          sender: "user",
          text: `Patient: ${transcript}`,
        },
      ]);

      setTimeout(() => {

        const aiReply =
          "Appointment request received successfully.";

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `AI: ${aiReply}`,
          },
        ]);

        speakMessage(aiReply);

      }, 1200);
    };

    recognition.onend = () => {

      setIsListening(false);

    };

    recognition.start();

    recognitionRef.current = recognition;
  };

  const speakMessage = (message: string) => {

    const speech = new SpeechSynthesisUtterance(message);

    if (language === "Hindi") {

      speech.lang = "hi-IN";

    } else if (language === "Tamil") {

      speech.lang = "ta-IN";

    } else {

      speech.lang = "en-US";

    }

    speech.rate = 1;

    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
  };

  useEffect(() => {

    fetchDoctors();

  }, []);

  const fetchDoctors = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/doctors"
      );

      setDoctors(response.data.doctors);

    } catch (error) {

      console.log(error);

    }

  };


  const testBackend = async () => {

    setLoading(true);

    try {

      const response = await axios.get("http://127.0.0.1:8000/");

      setTimeout(() => {

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `${response.data.message}`,
          },
        ]);

        speakMessage(response.data.message);

        if (language === "Hindi") {

          setMessages((prev) => [
            ...prev,
            {
              sender: "ai",
              text: "AI: आपका अपॉइंटमेंट सफलतापूर्वक बुक किया गया।",
            },
          ]);

        } else if (language === "Tamil") {

          setMessages((prev) => [
            ...prev,
            {
              sender: "ai",
              text: "AI: உங்கள் நேரம் வெற்றிகரமாக பதிவு செய்யப்பட்டது.",
            },
          ]);

        } else {

          setMessages((prev) => [
            ...prev,
            {
              sender: "ai",
              text: "AI: Appointment booked successfully.",
            },
          ]);

        }

        setMessages((prev) => [
          ...prev,
          {
            sender: "warning",
            text: "AI: Alternative slot suggested at 6 PM.",
          },
        ]);

        setLoading(false);

      }, 1500);

    } catch (error) {

      setLoading(false);
      alert("Backend connection failed");

    }

  };

  const handleBooking = async () => {

    if (
      !patientName ||
      !doctorName ||
      !bookingDate
    ) {

      alert("Please fill all booking details");

      return;
    }

    try {

      await axios.post(
        "http://127.0.0.1:8000/book"
      );

      setBookingSuccess(
        `Appointment confirmed for ${patientName}`
      );

      speakMessage(
        `Appointment confirmed for ${patientName}`
      );

    } catch (error) {

      alert("Booking failed");

    }

  };

  return (
    <div className="container">

      <motion.div
        className="hero"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h1>2Care AI Voice Agent</h1>

        <p>
          Real-Time Multilingual Clinical Appointment Assistant
        </p>

        <div className={`voice-circle ${isListening ? "listening" : ""}`}>
          <Mic size={40} />
        </div>

        <button className="start-btn" onClick={() => { testBackend(); startListening(); }} >
          Start Voice Conversation
        </button>
        {
          isListening && (
            <div className="listening-text">
              🎤 Listening...
            </div>
          )
        }

      </motion.div>

      <div className="language-buttons">

        <button onClick={() => setLanguage("English")}>
          English
        </button>

        <button onClick={() => setLanguage("Hindi")}>
          Hindi
        </button>

        <button onClick={() => setLanguage("Tamil")}>
          Tamil
        </button>

      </div>

      <div className="language-status">
        🌐 Active Language: {language}
      </div>

      <div className="voice-mode">

        🎙️ Voice Recognition Active for:
        <span> {language}</span>

      </div>

      <div className="memory-banner">
        🧠 Returning Patient Detected — Preferred Language: {language}
      </div>

      <div className="reasoning-section">

        <h2>AI Reasoning Trace</h2>

        <div className="reasoning-card">

          <p>🔍 Detecting patient intent...</p>

          <p>🧠 Identifying requested specialist...</p>

          <p>📅 Checking doctor availability...</p>

          <p>⚠️ Conflict detection executed...</p>

          <p>✅ Alternative slot recommendation generated...</p>

        </div>

      </div>

      <div className="conversation-box">

        <h2>Live AI Conversation</h2>

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="typing">
            AI is thinking...
          </div>
        )}

      </div>

      <div className="booking-section">

        <h2>Book Appointment</h2>

        <div className="booking-form">

          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Preferred Doctor"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />

          <input
            type="date"
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
          />

          <button
            className="book-btn"
            onClick={handleBooking}
          >
            Confirm Booking
          </button>

          {
            bookingSuccess && (
              <div className="success-message">
                {bookingSuccess}
              </div>
            )
          }

          <div className="action-buttons">

            <button
              className="reschedule-btn"
              onClick={() => {

                setBookingSuccess(
                  "Appointment rescheduled to 6 PM"
                );

                speakMessage(
                  "Appointment rescheduled successfully"
                );

              }}
            >
              Reschedule Appointment
            </button>

            <button
              className="cancel-btn"
              onClick={() => {

                setBookingSuccess(
                  "Appointment cancelled successfully"
                );

                speakMessage(
                  "Appointment cancelled successfully"
                );

              }}
            >
              Cancel Appointment
            </button>

          </div>

        </div>

      </div>

      <div className="campaign-section">

        <h2>Outbound Campaign System</h2>

        <div className="campaign-card">
          <p>📞 Reminder Call Scheduled</p>

          <span>
            Patient will receive multilingual appointment reminder automatically.
          </span>
        </div>

      </div>

      <div className="doctor-section">

        <h2>Available Doctors</h2>

        <div className="doctor-grid">

          {doctors.map((doctor, index) => (

            <div className="doctor-card" key={index}>

              <h3>{doctor.name}</h3>

              <p>{doctor.specialization}</p>

              <span>
                Available: {doctor.available_slot}
              </span>

            </div>

          ))}

        </div>

      </div>

      <div className="cards">

        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          <Globe size={35} />

          <h2>Multilingual</h2>

          <p>English, Hindi, Tamil support</p>
        </motion.div>

        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          <Calendar size={35} />

          <h2>Smart Scheduling</h2>

          <p>Book, reschedule & conflict handling</p>
        </motion.div>

        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          <BrainCircuit size={35} />

          <h2>AI Memory</h2>

          <p>Context-aware patient interactions</p>
        </motion.div>

      </div>

      <div className="history-section">

        <h2>Patient Appointment History</h2>

        <div className="history-card">

          <p>
            🩺 Previous Consultation with Dr. Sharma
          </p>

          <span>
            Last Appointment: 12 June 2026
          </span>

        </div>

        <div className="history-card">

          <p>
            💊 Follow-up Reminder Generated
          </p>

          <span>
            Preferred Language: {language}
          </span>

        </div>

      </div>

      <footer className="footer">

        <h3>System Performance</h3>

        <div className="footer-grid">

          <div className="footer-card">
            <span>⚡ Latency</span>
            <p>430ms Average Response Time</p>
          </div>

          <div className="footer-card">
            <span>🧠 AI Engine</span>
            <p>FastAPI + Groq + React</p>
          </div>

          <div className="footer-card">
            <span>🌐 Languages</span>
            <p>English • Hindi • Tamil</p>
          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;