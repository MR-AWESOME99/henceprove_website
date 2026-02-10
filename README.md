# Henceprove Redesign

A premium, cinematic EdTech platform built with the MERN stack.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, GSAP
- **Backend:** Node.js, Express, MongoDB
- **Database:** MongoDB

## Prerequisites
- Node.js installed
- MongoDB installed and running (or use Atlas URI)

## Setup Instructions

### 1. Clone & Install Dependencies
```bash
# Install root/backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Configuration
Create a `.env` file in the `server` directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### 3. Seed Database
Populate the database with initial course data:
```bash
node server/seed.js
```

### 4. Run the Application
You can run backend and frontend separately:

**Backend:**
```bash
# From root directory
cd server
node server.js
```

**Frontend:**
```bash
# From root directory
cd client
npm run dev
```

The frontend will run on `http://localhost:5173` and backend on `http://localhost:5000`.

## Project Structure
- `/client`: React Frontend application
- `/server`: Express Backend API
