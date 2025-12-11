# MediBook - Doctor Appointment Booking System

## Overview
MediBook is a full-stack appointment booking application connecting patients with doctors. It features a robust admin dashboard for managing doctors and slots, and a patient portal for booking appointments.

## Tech Stack
-   **Backend**: Node.js, Express, MongoDB
-   **Frontend**: React, Vite, TailwindCSS
-   **Docs**: `/docs` (System Design, Testing Report)

## Folder Structure
-   `/backend` - API Server
-   `/frontend` - React Application
-   `/docs` - Project Documentation

## Setup & Local Run

### Prerequisites
-   Node.js (v16+)
-   MongoDB Instance (URI required)

### Backend
1.  `cd backend`
2.  `npm install`
3.  Create `.env` based on `.env.example`
4.  `npm start` (Runs on port 3000)

### Frontend
1.  `cd frontend`
2.  `npm install`
3.  Create `.env` and set `VITE_API_URL=http://localhost:3000` (or your backend URL)
4.  `npm run dev` (Runs on port 5173)

## Deployment
1.  **Backend**: Deploy to any Node.js host (Render, Railway). Set `MONGODB_URI`.
2.  **Frontend**: Run `npm run build` in `/frontend`. Serve the `/dist` folder statically (Vercel, Netlify).

## Demo Credentials
-   **Admin Login**: `admin` / `admin123`
-   **Patient**: Register via UI

## Verification
Run `node deployment-check.js` in the root to verify readiness.
