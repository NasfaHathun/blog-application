# BlogSpace – Blog Application

Frontend (HTML/CSS/JS) + Backend (Node.js/Express, JWT auth, JSON-file storage).

## Run
```bash
cd backend
npm install
npm start
```
Open http://localhost:5000

## API
| Method | Endpoint             | Auth | Description        |
|--------|----------------------|------|--------------------|
| POST   | /api/auth/register   | No   | Register user      |
| POST   | /api/auth/login      | No   | Login, returns JWT |
| GET    | /api/blogs           | No   | All blogs          |
| GET    | /api/blogs/mine      | Yes  | My blogs           |
| POST   | /api/blogs           | Yes  | Create blog        |
| DELETE | /api/blogs/:id       | Yes  | Delete my blog     |
