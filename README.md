# Fraylon Backend

A REST API backend for the Fraylon Hackathon Platform — handles participant registration, team management, project submissions, and admin controls.

---

## Tech Stack

- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **BullMQ** for email queue (worker)
- **json2csv** for CSV export

---

## Local Setup

**1. Clone the repository**
```bash
git clone https://github.com/Fraylon-Technologies-Hackathon/Fraylon-backend.git
cd Fraylon-backend
```

**2. Install dependencies**
```bash
npm install
```

**3. Create your `.env` file**
```bash
cp .env.example .env
```
Fill in the values in `.env` (see Environment Variables section below)

**4. Run the server**
```bash
npm run dev
```

**5. Run the worker separately**
```bash
npm run worker
```

---
## API Documentation (Swagger)

Interactive API documentation is available using Swagger UI.

After running the server, open:

http://localhost:5000/api-docs

You can view and test all available endpoints directly from the browser.


## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/appName` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_long_random_secret` |
| `PORT` | Port the server runs on | `5000` |
| `NODE_ENV` | Environment mode | `development` |

>  Never commit your `.env` file. Only `.env.example` should be in the repo.

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new participant | No |
| POST | `/api/auth/login` | Login and get JWT token | No |

### Team
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/team/create` | Create a new team | Yes |
| GET | `/api/team/my-team` | Get current user's team | Yes |
| POST | `/api/team/join` | Join a team via invite code | Yes |
| POST | `/api/team/leave` | Leave current team | Yes |
| DELETE | `/api/team/remove/:memberId` | Remove a member (leader only) | Yes |
| DELETE | `/api/team/delete` | Delete the team (leader only) | Yes |

### Submission
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| POST | `/api/submission` | Create a new submission | Yes |
| GET | `/api/submission` | Get all submissions | Yes |
| GET | `/api/submission/:id` | Get submission by ID | Yes |
| PUT | `/api/submission/:id` | Update a submission | Yes |
| DELETE | `/api/submission/:id` | Delete a submission | Yes |

### Admin
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| GET | `/api/admin/registrations` | View all participants (paginated) | Admin only |
| GET | `/api/admin/registrations/:participantId` | View single participant | Admin only |
| GET | `/api/admin/submissions` | View all submissions (paginated) | Admin only |
| GET | `/api/admin/export/participants` | Export participants as CSV | Admin only |

> Admin routes require a valid JWT token from a participant with `role: "admin"`. Admin access can be granted directly via the database.

---

## Folder Structure

```
src/
├── config/         # Database connection
├── controllers/    # Route logic
├── middleware/     # Auth and admin middleware
├── models/         # Mongoose schemas
├── queue/          # BullMQ email queue
├── routes/         # Express routes
├── services/       # Business logic / helper services
├── workers/        # BullMQ email worker
└── server.js       # Entry point