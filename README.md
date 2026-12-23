# DeployTrack

A MERN application that tracks services, deployments and incidents. When something breaks, it shows which release happened just before, so the team knows where to look first.

## Features

- Signup and login (hashed passwords, JWT)
- Add, edit and delete services
- Log deployments and report incidents
- Update incident status: open, investigating, resolved
- Service health: Healthy, Degraded or Down
- Possible cause: the last successful production deployment before an incident
- Radar view of all services

## Technologies

MongoDB Atlas, Express.js, React (Vite), Node.js, Mongoose, JWT, bcryptjs

## Architecture

React client → Express routes → auth middleware → controllers → Mongoose models → MongoDB

```
server/   config, controllers, middleware, models, routes, server.js
client/   src (components, api.js, App.jsx)
```

## Setup and run

You need Node.js and a MongoDB Atlas connection string.

1. Clone the repository.
2. Create `server/.env`:
   ```
   PORT=3000
   MONGO_URI=your_connection_string
   JWT_SECRET=your_long_random_secret
   ```
3. Start the server:
   ```
   cd server
   npm install
   npm run dev
   ```
4. In a new terminal, start the client:
   ```
   cd client
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Screenshots

![Login](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)

## Testing (manual)

| Test | Result |
|---|---|
| Signup through the API | Passed |
| Critical incident marks the service Down | Passed |
| Possible cause shows the earlier deployment | Passed |
| Empty incident update is rejected with "Invalid status" | Passed |

## Known limitations

- All users share one dashboard and there are no roles.
- The possible cause is based only on timing.
- Deployments and incidents cannot be edited or deleted individually.
- No token revocation or login rate limiting.
- No automated tests.
- The API address is fixed to localhost.

## AI development experience

I used the Code0 VS Code extension for setup and review. I also used another AI assistant (Claude) for guidance and much of the code.

### 1. Server setup
- **How Code0 helped:** created the Express server, database connection and error handler.
- **What I verified:** ran the server, connected MongoDB Atlas, added CORS and fixed a line order error.
- **Outcome:** the server runs and connects to the database.

### 2. Code review
- **How Code0 helped:** flagged missing request validation and two possible crashes.
- **What I verified:** checked the findings against the code; the two crash claims did not apply. Tested an empty incident update.
- **Outcome:** added status validation, which returns a 400 error.

### 3. Security check
- **How Code0 helped:** reviewed token handling, secrets and input handling.
- **What I verified:** the controllers only use named fields, so extra fields are ignored.
- **Outcome:** recorded token revocation and rate limiting as limitations.
