# Whatsapp Forward Images

A fullstack image generator app using React, Node.js, MongoDB, and Google Gemini API.

## Features
- Enter a prompt to generate images using Google Gemini
- Images are saved in MongoDB and displayed in the frontend

## Setup

### Backend
1. Copy `.env.example` to `.env` and fill in your MongoDB URI and Gemini API key.
2. Run `npm install` in `backend`.
3. Start the backend: `npm start` (default port: 5000)

### Frontend
1. Run `npm install` in `frontend`.
2. Start the frontend: `npm start` (default port: 3000)

## Environment Variables
See `.env.example` for required variables.

## API
- `POST /api/images` — Generate and save image from prompt
- `GET /api/images` — List generated images

## License
MIT