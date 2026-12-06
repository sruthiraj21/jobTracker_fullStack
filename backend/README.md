# JobTrackr – Secure Job Application Tracker API

JobTrackr is a RESTful API built using Node.js, Express.js, and MongoDB to help users manage and track their job applications securely.

The API supports user authentication, role-based authorization, application management, and security features.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt
- Helmet
- Express Rate Limit
- CORS

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt with 12 salt rounds.
- JWT-based authentication.
- Protected routes.
- Get currently logged-in user details.

### 2. Authorization
- Role-based access control.
- Two roles: User and Admin.
- Normal users can access only their own job applications.
- Admins can access application statistics across all users.

### 3. Job Application Management
- Create a job application.
- View all personal applications.
- View a specific application.
- Update application details.
- Delete applications.
- Add notes to applications.
- Filter applications by status.
- Search applications.
- Pagination.

### 4. Security Features
- Passwords are never returned in API responses.
- JWT verification middleware.
- Bcrypt password hashing.
- Helmet for HTTP security headers.
- Login rate limiting (5 attempts per 15 minutes).
- NoSQL injection protection using Mongoose sanitization.
- Input validation.
- Owner-based resource protection.

## Project Structure

```text
job_tracker/
│
├── src/
│   ├── config/
│   │
│   ├── controllers/
│   │   ├── applicationControllers.js
│   │   ├── authControllers.js
│   │   └── adminControllers.js
│   │
│   ├── middleware/
│   │   ├── authorize.js
│   │   ├── protect.js
│   │   ├── requestLogger.js
│   │   ├── notFound.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── application.js
│   │   └── user.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
```

### 2. Navigate to the project directory

```bash
cd job_tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

Never upload your actual `.env` file to GitHub.

### 5. Start the server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get logged-in user details | Protected |

### Job Applications

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/applications` | Get all personal applications | Protected |
| GET | `/api/applications/:id` | Get application by ID | Protected |
| POST | `/api/applications` | Create application | Protected |
| PATCH | `/api/applications/:id` | Update application | Protected |
| DELETE | `/api/applications/:id` | Delete application | Protected |
| POST | `/api/applications/:id/notes` | Add a note | Protected |
| GET | `/api/applications/stats` | Get personal application statistics | Protected |

### Admin

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/admin/stats` | Get statistics across all users | Admin |

## Authentication

JobTrackr uses JWT authentication.

After successful registration or login, the server returns a JWT token.

For protected endpoints, include the token in the request header:

```text
Authorization: Bearer <your_jwt_token>
```

## Authorization

JobTrackr supports two roles:

- **User:** Can manage only their own job applications.
- **Admin:** Can access administrative statistics across all users.

Unauthorized requests receive appropriate HTTP status codes.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Security Considerations

- Passwords are hashed using bcrypt before saving.
- JWT tokens are used to authenticate protected requests.
- Helmet adds security-related HTTP headers.
- Express Rate Limit restricts repeated login attempts.
- Mongoose sanitization helps protect against NoSQL injection.
- Application queries are scoped to the authenticated user's ID.
- React automatically escapes text rendered through JSX expressions. Avoid rendering untrusted content using `dangerouslySetInnerHTML` without proper sanitization.

## Testing

The API can be tested using Postman.

Important test cases include:

1. Register two different users.
2. Login and obtain JWT tokens.
3. Access protected routes using valid tokens.
4. Verify that users cannot access another user's applications.
5. Verify that normal users cannot access admin routes.
6. Test login rate limiting.
7. Test invalid credentials and malformed inputs.
8. Test NoSQL injection attempts.

## Future Improvements

- Frontend integration using React.
- Password reset functionality.
- Refresh token implementation.
- Advanced application analytics.
- Deployment to a cloud platform.

## Author

Developed as part of the JobTrackr project.







