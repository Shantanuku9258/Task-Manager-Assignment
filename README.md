# User Task Management Dashboard

A simple task management app I built to practice full-stack development. It lets users sign up, log in, and manage their personal tasks.

## What I Used

**Frontend:**
- React with Vite (fast dev server)
- Tailwind CSS (for styling)
- React Router (for navigation)
- Axios (for API calls)

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

## Project Structure

The project is split into two main folders:

- `frontend/` - React app
- `backend/` - Express API server

Each folder has its own `package.json` and runs independently.

## Setup

### Backend

1. Go to the backend folder:
   ```bash
   cd backend
   ```

2. Install packages:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend folder:
   ```
   MONGODB_URI=mongodb://localhost:27017/taskmanagement
   JWT_SECRET=your-secret-key-here-change-this
   PORT=5000
   ```

4. Make sure MongoDB is running on your machine.

5. Start the server:
   ```bash
   npm run dev
   ```

The API will run on `http://localhost:5000`

### Frontend

1. Go to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install packages:
   ```bash
   npm install
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```

The app will open in your browser (usually `http://localhost:5173`)

## API Overview

### Authentication

- `POST /api/auth/register` - Create new account
  - Body: `{ name, email, password }`
  - Returns: `{ user, token }`

- `POST /api/auth/login` - Login
  - Body: `{ email, password }`
  - Returns: `{ user, token }`

### Tasks (requires authentication)

All task endpoints need a JWT token in the Authorization header: `Bearer <token>`

- `GET /api/tasks` - Get all tasks for logged-in user
- `POST /api/tasks` - Create new task
  - Body: `{ title, description?, completed? }`
- `PUT /api/tasks/:id` - Update task
  - Body: `{ title?, description?, completed? }`
- `DELETE /api/tasks/:id` - Delete task

## How It Works

1. Users sign up or log in through the frontend
2. The backend creates a JWT token and stores it in localStorage
3. All task requests include this token for authentication
4. Each user only sees and can modify their own tasks
5. Tasks are stored in MongoDB with a reference to the user

## Notes on Scaling

Right now this is set up for learning and small projects. If you wanted to scale it:

- Add rate limiting to prevent abuse
- Use environment-specific configs (dev/staging/prod)
- Add input validation on the backend (I kept it simple)
- Consider pagination for task lists if they get large
- Add proper error logging (currently just console.log)
- Use a more robust token refresh strategy
- Add database indexes for better query performance

But for a personal project or portfolio piece, it works great as-is.

## What I Learned

Building this helped me understand:
- How to structure a full-stack app
- JWT authentication flow
- Connecting React to a REST API
- MongoDB with Mongoose
- Basic error handling

Feel free to use this as a starting point for your own projects!
<img width="1476" height="909" alt="Screenshot 2025-12-30 180035" src="https://github.com/user-attachments/assets/22241607-f81e-4170-8167-928980a3e23f" />
<img width="1107" height="842" alt="Screenshot 2025-12-30 181639" src="https://github.com/user-attachments/assets/d75e94d0-85f6-4f10-9449-87f24db2cf07" />


