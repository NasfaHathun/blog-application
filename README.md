# BlogSpace – Full Stack Blog Application

A responsive blog platform where users can register, log in, write blogs and manage their own posts.

## Features

- Responsive multi-page frontend (Home, Login, Register, Dashboard, Create Blog, Blog Details)
- Light and dark mode with theme toggle
- Search and category filters
- Markdown-style formatting (bold, italic, lists, links, images)
- Register and login with bcrypt password hashing
- JWT authentication with protected routes
- Delete own blogs only (ownership check)

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Backend:** Node.js, Express.js
- **Auth:** JSON Web Token (JWT), bcryptjs
- **Storage:** JSON file (`backend/data/db.json`), to be replaced by MongoDB in Module 3

## Run Locally

```bash
cd backend
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm start
```

Set `JWT_SECRET` in `backend/.env` to any long random string, then open http://localhost:5000

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register a user |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/blogs | No | All blogs (optional `?category=`) |
| GET | /api/blogs/mine | Yes | Logged-in user's blogs |
| GET | /api/blogs/:id | No | Single blog |
| POST | /api/blogs | Yes | Create a blog |
| DELETE | /api/blogs/:id | Yes | Delete own blog |

## Project Structure

```
blog-application/
├── frontend/          # HTML, CSS, JS, images
│   ├── css/
│   ├── js/
│   └── images/
└── backend/           # Express server
    ├── routes/        # auth.js, blogs.js
    ├── middleware/    # auth.js (JWT check)
    ├── utils/         # db.js (JSON storage)
    └── server.js
```