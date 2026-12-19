# CodeArena – Coding Practice Tracker

CodeArena is a full-stack coding practice tracker that helps developers organize coding problems, monitor their progress, and maintain consistency in their problem-solving journey.

## Features

- **Dashboard:** View total problems, solved problems, attempted problems, and pending problems.
- **Problem Management:** Add, view, edit, and delete coding problems.
- **Bookmarks:** Save important problems for quick access.
- **Search:** Find problems by title, topic, or coding platform.
- **Filters:** Filter problems by difficulty, status, and platform.
- **Progress Tracking:** Track problems as To Do, Attempted, or Solved.
- **Database Persistence:** Store coding practice data in MongoDB.
## Screenshots

### Dashboard
![CodeArena Dashboard](docs/screenshots/dashboard.png)

### Add Problem
![Add Coding Problem](docs/screenshots/add-problem.png)

### Search and Filters
![Search and Filter Problems](docs/screenshots/search-filters.png)

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 AI coding assistant

## Project Structure

```text
CodeArena/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── problemController.js
│   ├── models/
│   │   └── CodingProblem.js
│   ├── routes/
│   │   └── problemRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Akshay1234-tm/CodeArena.git
cd CodeArena
```

### 2. Configure the backend

Navigate to the server folder:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

### 3. Start the backend

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### 4. Configure and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/problems`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/problems` | Retrieve all problems |
| GET | `/api/problems/:id` | Retrieve a problem by ID |
| POST | `/api/problems` | Create a new problem |
| PUT | `/api/problems/:id` | Update a problem |
| DELETE | `/api/problems/:id` | Delete a problem |

## Application Workflow

1. Add coding problems from supported platforms.
2. Organize them by topic and difficulty.
3. Update their progress as you practise.
4. Bookmark important problems.
5. Search and filter your collection.
6. Monitor your overall coding progress through the dashboard.

## AI-Assisted Development

Code0, an AI coding assistant, was used during development for code reviews, implementation planning, and identifying potential improvements.

AI-generated recommendations were independently evaluated before deciding whether to apply them.

### AI-Assisted Activities

**Activity 1: Database Schema Review**
- Code0 reviewed the Mongoose CodingProblem schema.
- Suggested improvements to validation and schema structure.
- Independently evaluated and selected relevant recommendations.

**Activity 2: Backend API and CRUD Review**
- Code0 analysed Express routes, controller functions, and frontend integration.
- Suggested approaches for Edit and Delete functionality.
- Verified the existing backend endpoints and evaluated the proposed implementation.

**Activity 3: Frontend Code Review**
- Code0 reviewed the React component and CSS, suggesting improvements to API configuration, state handling, error handling, and form validation.
- Independently verified the suggestions against the existing implementation.
- Confirmed that CRUD and bookmark updates already wait for successful API responses, and URL inputs already use browser URL validation.
- Evaluated the remaining suggestions and avoided unnecessary changes to working functionality.

## Testing

The application was manually tested for:

- Adding, viewing, editing, and deleting problems.
- Bookmarking and persistence after refresh.
- Searching by title, topic, and platform.
- Applying multiple filters and clearing them.
- Dashboard navigation and statistics.
- Empty search results.

**Result:** 10 out of 10 functional test cases passed.

Additional verification:
- Frontend production build completed successfully.
- ESLint completed without reported errors.
- Backend JavaScript syntax checks passed.

## Future Enhancements

- User authentication and individual user accounts.
- Deployment with a production backend API.
- Advanced coding progress analytics.

## Author

Developed as a full-stack web development project using the MERN stack.