# Assignment 03 - Phase 1 (React + Node + MongoDB)

This project contains a two-tier application:
- Frontend: React (Vite)
- Backend API: Node.js + Express
- Database: MongoDB running locally

## Project Structure

- `frontend/` - React application
- `backend/` - Node.js API with MongoDB integration

## Prerequisites

- Node.js 18+
- npm
- MongoDB installed and running locally on `mongodb://127.0.0.1:27017`

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and proxies `/api` to the backend.

## API Endpoints

- `GET /api/health`
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id/toggle`
- `DELETE /api/todos/:id`
