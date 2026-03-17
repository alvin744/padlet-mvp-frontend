# Padlet Prompts MVP
*A lightweight collaboration workflow inspired by Padlet*

## 🚀 Live Demo
- Frontend: `https://padlet-mvp-frontend.onrender.com/`
- Backend API: `https://padlet-mvp-backend.onrender.com/`

## 🧠 Problem Statement
Padlet is widely used for open-ended collaboration, especially in education. However, it lacks structured workflows for:
- Guided participation
- Tracking contributions
- Providing feedback

This creates friction for facilitators who want both engagement and structure.

## 💡 Solution
This project explores how Padlet could evolve with a lightweight workflow layer using **Prompts** and **Responses**.

Instead of rigid "assignments," the system introduces:
- **Prompts** → structured discussion starters
- **Responses** → user contributions
- **Feedback** → facilitator input

The goal is to enhance structure without losing Padlet’s flexibility.

## 🧩 Key Features

### 👩‍🏫 Facilitator
- Create prompts
- View all contributions in a board-style layout
- Provide feedback on responses

### 👩‍🎓 Participant
- View available prompts
- Submit responses
- Engage in structured collaboration

## 🏗️ System Architecture
```text
Frontend (React + Vite)
        ↓
API Layer (Axios)
        ↓
Backend (Node.js + Express)
        ↓
Database (SQLite)