# BookShelf — Personal Book Library

A clean, scalable, and production-ready full-stack web application to manage a personal book library. Built strictly following real-world best practices.

## 🧱 Tech Stack
- **Frontend:** React (Vite), Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL via Prisma ORM
- **Deployment Targets:** Vercel (Frontend), Render/Railway (Backend & Database)

## ✨ Features
- **Strict CRUD Operations**: Create, Read, Update, Delete books.
- **Filtering & Search**: Instantly find books by title, author, genre, or status.
- **Premium UI**: Clean, responsive aesthetic with dark mode and micro-interactions.
- **Dashboard Metrics**: Quick glance at total books, completed reads, and books on your wishlist.
- **Advanced Features**: Keyboard shortcuts (`Ctrl + N` to create a new book), loading skeletons, empty state UI, toaster notifications, export to CSV/JSON.

## 🗂️ Project Structure
```
Book Shelf
├── server/               # Backend Express App
│   ├── prisma/           # Prisma schema and client
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   ├── middleware/       # Validation middleware
│   ├── app.js            # Express application setup
│   └── server.js         # Entry point
└── client/               # Frontend React App
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── pages/        # Main route views
    │   ├── services/     # Axios API services
    │   ├── utils/        # Export utility functions
    │   ├── App.jsx       # Root component and router
    │   └── main.jsx      # React DOM rendering
```

## 🚀 Setup Steps

### 1. Database Configuration (Prisma)
The database must be reachable for `npx prisma generate` and migrations to work.
Create `server/.env` and supply your PostgreSQL connection string:
```
PORT=5000
DATABASE_URL="postgresql://user:password@hostname:5432/dbname?schema=public"
```

Run Prisma setup:
```bash
cd server
npm install
npx prisma generate
npx prisma db push
```
*(If you want to create migration files incrementally, use `npx prisma migrate dev` instead of `db push`)*

### 2. Run Backend
```bash
cd server
npm run start
```
*Runs on http://localhost:5000*

### 3. Run Frontend
Navigate to the `client` folder and configure `.env` if your API url differs from localhost.
Create `client/.env`:
```
VITE_API_URL=http://localhost:5000/api/books
```
Then start the dev server:
```bash
cd client
npm install
npm run dev
```
*Runs on http://localhost:5173*

## 🌍 Deployment Links

* **Frontend (Vercel):** *[Insert Vercel URL Here After Deployment]*
* **Backend (Render/Railway):** *[Insert Backend URL Here After Deployment]*
* **Database (Supabase/Neon/Railway):** Hosted PostgreSQL instance.

Ensure to add your backend URL to your Vercel `VITE_API_URL` environment variables, and the Frontend URL to the Backend `CORS` origins in production.
