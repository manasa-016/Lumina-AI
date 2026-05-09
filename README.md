# 🚀 Lumina – AI Powered Chatbot

**Lumina** is a full-stack AI chatbot application built using **React + FastAPI** with **LLM integration** for intelligent real-time conversations.  
The project is deployed using **Vercel (Frontend)** and **Render (Backend)**.

---

# 🌐 Live Demo

### Frontend (Vercel)
https://lumina-eta-seven.vercel.app/

### Backend API (Render)
https://fastapi-with-db-hmex.onrender.com/

---

# ✨ Features

- 💬 Real-time AI chatbot interaction  
- 🧠 LLM-powered intelligent responses  
- 🔐 Secure environment variable handling  
- 📩 Email verification system  
- 🌐 Fully deployed frontend and backend  
- ⚡ Modular and scalable backend architecture  
- 📱 Responsive UI design  

---

# 🛠 Tech Stack

## Frontend
- React (Vite)
- JavaScript
- CSS

## Backend
- FastAPI (Python)
- SQLite

## AI Integration
- Google Generative AI API

## Deployment
- Vercel (Frontend)
- Render (Backend)

---

# 📁 Project Structure

```bash
Lumina/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── routes/
│   ├── schemas/
│   ├── utils/
│   ├── main.py
│   ├── db.py
│   ├── models.py
│   └── requirements.txt
```

---

# ⚙️ How to Run the Project Locally

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/lumina-ai.git
cd lumina-ai
```

---

# 🔧 Backend Setup

## Navigate to backend folder

```bash
cd backend
```

## Create virtual environment

### Windows
```bash
python -m venv venv
venv\Scripts\activate
```

### Mac/Linux
```bash
python3 -m venv venv
source venv/bin/activate
```

---

## Install dependencies

```bash
pip install -r requirements.txt
```

---

## Run backend server

```bash
uvicorn main:app --reload
```

Backend will run on:
```bash
http://127.0.0.1:8000
```

---

# 💻 Frontend Setup

## Navigate to frontend folder

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

---

## Start frontend

```bash
npm run dev
```

Frontend will run on:
```bash
http://localhost:5173
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend folder:

```env
DATABASE_URL=your_database_url
GOOGLE_API_KEY=your_google_api_key
SENDER_EMAIL=your_email
APP_PASSWORD=your_app_password
```

---

# 👤 How Users Can Use Lumina

1. Open the live website using the Vercel link  
2. Sign up / verify email (if enabled)  
3. Start chatting with the AI assistant  
4. Ask questions and receive AI-generated responses in real time  

---

# 🚀 Deployment

## Frontend Deployment
- Vercel

## Backend Deployment
- Render

---

# 🧠 Learnings from This Project

- Building full-stack AI applications  
- Integrating LLM APIs into production apps  
- Handling frontend-backend communication  
- Deployment and debugging in production  
- Managing environment variables securely  

---

# 🔮 Future Improvements

- JWT Authentication  
- Chat history storage  
- Streaming AI responses  
- Dark mode UI  
- Multiple AI model support  

---

# 🤝 Contributing

Contributions and suggestions are welcome!

---

# 📌 Author

**Manasa M**  
Developer of **Lumina** 🚀