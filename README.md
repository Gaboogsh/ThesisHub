# ThesisHub

ThesisHub is a MERN thesis task-management system developed as a school project. It provides separate administrator and user experiences for organizing thesis work, assigning tasks, tracking progress, and generating reports.

## Overview

The application uses a React frontend and an Express/MongoDB backend. Administrators can create tasks, manage users, monitor dashboard activity, and export reports. Users can view assigned work, update task status, manage checklists, and review task details.

## Key Features

- Authentication with role-based access
- Administrator dashboard and analytics
- User dashboard
- Task creation and assignment
- Task status and checklist updates
- User management
- Profile image upload
- Excel report export
- Protected API routes
- Responsive React interface

## Technology

- React 19
- React Router
- Vite
- Tailwind CSS
- Axios
- Express
- MongoDB and Mongoose
- JSON Web Tokens
- Multer
- ExcelJS

## Project Structure

```text
ThesisHubUp/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── frontend gabo/
    └── ThesisHub/
        ├── src/
        ├── pages/
        ├── utils/
        └── package.json
```

## Getting Started

### Backend

1. Enter the `backend` directory.
2. Install dependencies with `npm install`.
3. Create a `.env` file with the MongoDB connection string, JWT secret, client URL, and server port.
4. Start the server with `npm run dev`.

### Frontend

1. Enter `frontend gabo/ThesisHub`.
2. Install dependencies with `npm install`.
3. Configure the API URL in the frontend utilities.
4. Start the development server with `npm run dev`.

## Notes

This repository contains a school-project implementation. Environment variables, database credentials, and production security settings should be reviewed before deployment.
