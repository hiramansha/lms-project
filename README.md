# LMS Starter (Next.js 13 + TypeScript + Express + MongoDB)

A runnable full-stack starter inspired by the supplied LMS screenshot. Includes a dark learning page, course/lesson sidebar, question posting, replies, JWT auth, and MongoDB models.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- MongoDB local or MongoDB Atlas connection string
- npm

## 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Set `MONGODB_URI` and a long random `JWT_SECRET` in `server/.env`. API runs at http://localhost:5000.

## 2. Frontend
In a second terminal:
```bash
cd client
cp .env.local.example .env.local
npm install
npm run dev
```
Open http://localhost:3000.

## Demo notes
- The UI uses sample course data so the learning screen is visible immediately.
- Backend endpoints are ready for registration/login, course CRUD, questions and replies.
- Register via `POST /api/auth/register`, then use the returned token as `Authorization: Bearer <token>`.
- For a real deployment, add input validation, rate limiting, email verification, password reset, upload storage (S3/Cloudinary), and role checks on every admin route.

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/courses`
- `POST /api/courses` (instructor/admin)
- `GET /api/courses/:id`
- `POST /api/questions` (authenticated)
- `POST /api/questions/:id/replies` (authenticated)
