# BlogSpace – Full Stack Blog Application

A responsive, full-stack blog platform where users can register, write and format posts, upload images, comment, like, save drafts and get notified when someone engages with their work.

**Live demo:** https://blog-application-production-d08df093.up.railway.app

> The free hosting tier sleeps when idle, so the first load can take 30–60 seconds.

## Features

- **Authentication:** Register and login with bcrypt password hashing and JWT-protected routes
- **Blog management:** Create, read, update and delete your own posts, with ownership checks
- **Rich text editor:** Bold, italic, bullet and numbered lists, links and inline images
- **Images:** Featured image per post, cover and profile photos, with size and type checks
- **Drafts:** Save posts as drafts (visible only to you) and publish later
- **Engagement:** Views, likes, threaded comments with delete, and a notification bell for likes and comments
- **Discovery:** Search, category filters and paginated "Load more"
- **Profile:** Edit name, bio, photo and cover; change password after verifying the current one
- **UI:** Responsive layout for desktop and mobile, light and dark mode, toasts and loading states
- **Deployment:** Containerised with Docker and deployed on Railway

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6), DOMPurify
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Auth:** JSON Web Token (JWT), bcryptjs
- **Deployment:** Docker, Railway

## Project Structure

```
blog-application/
├── Dockerfile
├── .dockerignore
├── frontend/              # Pages, CSS, JavaScript, images
│   ├── css/style.css
│   ├── js/common.js
│   ├── index.html         # Home
│   ├── blog.html          # Blog details, likes, comments
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── create-blog.html
│   ├── edit-blog.html
│   └── profile.html
└── backend/
    ├── server.js
    ├── models/            # User, Blog, Comment, Notification
    ├── routes/            # auth.js, blogs.js
    ├── middleware/        # auth.js (JWT check)
    └── utils/db.js        # MongoDB connection
```

## Run Locally

```bash
cd backend
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm start
```

In `backend/.env`, set:

- `JWT_SECRET`: any long random string
- `MONGODB_URI`: your MongoDB Atlas connection string

Then open http://localhost:5000

## Environment Variables

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `PORT` | Optional. Defaults to 5000 (Railway sets it automatically) |

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register a user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Own profile with totals |
| PUT | `/api/auth/me` | Yes | Update name, bio, photo, cover |
| PUT | `/api/auth/password` | Yes | Change password (current password required) |
| GET | `/api/blogs` | No | Published blogs (optional `?category=`) |
| GET | `/api/blogs/mine` | Yes | Own blogs, including drafts |
| GET | `/api/blogs/:id` | No | Single blog (drafts: owner only) |
| POST | `/api/blogs` | Yes | Create a blog or draft |
| PUT | `/api/blogs/:id` | Yes | Edit own blog (also publish or unpublish) |
| DELETE | `/api/blogs/:id` | Yes | Delete own blog and its comments |
| POST | `/api/blogs/:id/view` | No | Count a view |
| POST | `/api/blogs/:id/like` | Yes | Toggle like |
| GET | `/api/blogs/:id/comments` | No | List comments |
| POST | `/api/blogs/:id/comments` | Yes | Add a comment |
| DELETE | `/api/blogs/:id/comments/:commentId` | Yes | Delete own comment |
| GET | `/api/blogs/notifications/mine` | Yes | Notifications and unread count |
| POST | `/api/blogs/notifications/read` | Yes | Mark all as read |

## Deployment

The app is deployed on Railway using the `Dockerfile` in the repo root. Railway builds the image and runs `node server.js`. The backend also serves the frontend, so one service handles both.

Set these variables in the Railway dashboard: `MONGODB_URI` and `JWT_SECRET`. In MongoDB Atlas, allow the Railway server to connect under **Network Access**.

## Roadmap

- [x] Module 1: Frontend (HTML, CSS, JavaScript)
- [x] Module 2: Backend (Node.js, Express, REST APIs)
- [x] Module 3: Database integration (MongoDB Atlas with Mongoose)
- [x] Module 4: CRUD (create, read, update, delete)
- [x] Module 5: Profile and dashboard security
- [x] Module 6: Final project and deployment (Railway)

## Author

**Nasfa Hathun**
GitHub: [@NasfaHathun](https://github.com/NasfaHathun)