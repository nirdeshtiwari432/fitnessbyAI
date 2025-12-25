# 🏋️‍♂️ AI Fitness Planner – Frontend

A modern **AI-powered fitness planner frontend** built with **React + Tailwind CSS**.  
Users can generate personalized workout & diet plans, view AI-generated images, listen to spoken plans, and export results as a PDF.

---

## 🚀 Features

### ✅ User Input Form
Collects:
- Name, Age, Gender  
- Height & Weight  
- Fitness Goal  
- Fitness Level  
- Workout Location  
- Diet Preference  
- Medical History & Stress Level  

---

### 🧠 AI-Powered Plan Generation
- Connects to backend AI API  
- Generates:
  - 🏋️ Workout plans  
  - 🥗 Diet plans  
  - 💡 Health tips  

---

### 🔊 Voice Features
- Read workout plan  
- Read diet plan  
- Pause / Resume / Stop speech  
- Uses **Web Speech API**

---

### 🖼️ AI Image Generation
- Click any workout or food item  
- AI generates a realistic image  
- Powered by **Pollinations AI (Free – No API Key Required)**  

---

### 📄 Export
- Export full plan as **PDF**

---

### 🌙 UI Features
- Dark / Light mode  
- Responsive layout  
- Clean and modern UI  

---

## 🧱 Tech Stack

| Category | Technology |
|--------|------------|
| Framework | React (Vite / CRA) |
| Styling | Tailwind CSS |
| API Calls | Axios |
| Voice | Web Speech API |
| Image Generation | Pollinations AI |
| PDF Export | html2pdf.js |
| State Management | React Hooks |

---

## 📂 Folder Structure

```
src/
│
├── components/
│   ├── WorkoutTable.jsx
│   ├── DietTable.jsx
│   ├── TipsList.jsx
│   ├── ImageModal.jsx
│
├── pages/
│   └── GeneratePlan.jsx
│
├── services/
│   └── api.js
│
├── utils/
│   ├── speak.js
│   └── exportPdf.js
│
└── App.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone <your-repo-url>
cd frontend
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Setup Environment Variables
Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

> Replace with your backend URL if deployed.

---

### 4️⃣ Run the Project
```bash
npm run dev
```

Application runs at:
```
http://localhost:5173
```

---

## 🧠 How Image Generation Works

Uses **Pollinations AI**:
```
https://image.pollinations.ai/prompt/{your-text}
```

✔ Free  
✔ No API Key  
✔ Fast image generation  

---

## 🗣️ Voice Controls

Available buttons:
- 🔊 Read
- ⏸ Pause
- ▶ Resume
- ⛔ Stop  

Uses browser **SpeechSynthesis API**.

---

## 📄 Export PDF

- Export full workout + diet plan  
- Uses `html2pdf.js`

---

## 🧪 How to Use

1. Fill user details  
2. Click **Generate Plan**  
3. View workout & diet  
4. Click image icons to preview  
5. Use voice controls  
6. Export as PDF  

---

## 🚀 Future Enhancements

- User authentication  
- Save plans to database  
- History tracking  
- Progressive Web App (PWA)  
- AI recommendation improvements  

---

## 👨‍💻 Author

**Nirdesh Tiwari**  
AI Fitness Planner – Full Stack Project  

---

## 📜 License

MIT License  
Free to use, modify, and distribute.
