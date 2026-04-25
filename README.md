# 🚀 Growth Checker

Growth Checker is a full-stack timeline-based tracking system that allows users to manage and visualize their progress in an organized way.

---

## 📌 Features

- Add stages with description, date, and optional file upload  
- View stages in chronological order  
- Update and delete stages  
- File upload support using Multer  
- Full CRUD operations  
- Dynamic UI updates  

---

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript (DOM, Fetch API)

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**File Upload**
- Multer

---

## ⚙️ API Endpoints

| Method | Endpoint        | Description        |
|--------|---------------|--------------------|
| GET    | /stages        | Fetch all stages   |
| POST   | /stages        | Add a stage        |
| PUT    | /stages/:id    | Update a stage     |
| DELETE | /stages/:id    | Delete a stage     |

---

## 🔄 Project Flow

Frontend → Fetch API → Express → Mongoose → MongoDB → Response → UI Update

---

## 🧠 Backend Overview

- RESTful API implementation  
- Schema defined using Mongoose  
- Async operations handled using async/await  
- Error handling using try-catch  
- Validation for required fields  

---

## 📂 Folder Structure

project/
├── frontend/
├── backend/
│   ├── server.js
│   └── uploads/
├── package.json
└── README.md

---

## 🚀 How to Run

1. Clone repo:
git clone https://github.com/your-username/growth-checker.git

2. Install dependencies:
npm install

3. Run server:
node server.js

4. Open frontend using Live Server or browser

---

## 🎯 Key Concepts

- REST APIs  
- CRUD Operations  
- Middleware (CORS, express.json, Multer)  
- MongoDB document structure  
- Mongoose ODM  

---

## 🌟 Highlights

- Timeline-based tracking  
- File upload integration  
- Clean frontend-backend communication  

---

## 👩‍💻 Author

Vaishnavi Dwivedi

---

## 📜 License

MIT License
