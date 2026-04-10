# Assignment 03 - Phase 1 and Phase 2 (React + Node + MongoDB)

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

## Docker Setup

Build and run the full stack with Docker Compose:

```bash
docker compose up --build
```

Then open the application at `http://localhost:8080`.

If you want to run MongoDB separately first, you can also use:

```bash
docker run -d --name ass03-mongo -p 27017:27017 -v ass03_mongo_data:/data/db mongo:7
```

To build individual images:

```bash
docker build -t ass03-backend ./backend
docker build -t ass03-frontend ./frontend
```

## API Endpoints

- `GET /api/health`
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id/toggle`
- `DELETE /api/todos/:id`
