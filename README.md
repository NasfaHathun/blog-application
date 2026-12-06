# BlogSpace – Full Stack Blog Application

A responsive blog platform where users can register, log in, write blogs and manage their own posts.

## Features

- Responsive multi-page frontend (Home, Login, Register, Dashboard, Create Blog, Blog Details)
- Light and dark mode with theme toggle
- Search and category filters
- Rich text editor (bold, italic, lists, links, images)
- Featured image upload per blog
- Register and login with bcrypt password hashing
- Show/hide password toggle
- JWT authentication with protected routes
- Delete own blogs only (ownership check)
- Data stored in MongoDB Atlas
- User profile with photo, cover image, bio and password change (current password verified)
- Edit profile in a modal, email is read-only

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6), DOMPurify
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JSON Web Token (JWT), bcryptjs

## Run Locally

```bash
cd backend
npm install
cp .env.example .env   # Windows: copy .env.example .env
npm start
```

In `backend/.env`, set:

- `JWT_SECRET` to any long random string
- `MONGODB_URI` to your MongoDB Atlas connection string (Atlas → Connect → Drivers)

Then open http://localhost:5000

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
    ├── models/        # User.js, Blog.js (Mongoose schemas)
    ├── routes/        # auth.js, blogs.js
    ├── middleware/    # auth.js (JWT check)
    ├── utils/         # db.js (MongoDB connection)
    ├── .env.example   # Environment variable template
    └── server.js
```