# PacketPlay — BEE Full-Stack Edition

A full-stack network topology simulator designed as one integrated project to demonstrate the Backend Engineering syllabus.

## Features
- React network workspace: add, drag, select and configure PCs, routers and servers.
- Connect devices and trace routes using breadth-first search (BFS).
- Express REST API with authentication, protected resources and centralized error handling.
- JWT login/register, bcrypt password hashing and rate-limited login.
- MongoDB/Mongoose persistence for users and saved topologies.
- Topology CRUD, search, pagination, JSON import and streamed JSON export.
- Responsive interface, controlled forms, conditional rendering and React Router.
- Learning guide that explains the concepts demonstrated by the project.

## Run locally
Requirements: Node.js 18+ and MongoDB Community Server or MongoDB Atlas.

1. Extract the ZIP and open the project folder in a terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and set `MONGO_URI` and a long random `JWT_SECRET`. If MongoDB Atlas SRV lookup fails, set `MONGO_DNS_SERVERS` to a DNS resolver allowed on your network.
4. Start the app:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173`. The API runs on `http://localhost:5000`.

Production build:
```bash
npm run build
```
For a production deployment, serve `dist/` from a static host and configure the API origin/reverse proxy. Configure HTTPS, secure secrets, backups, upload scanning and a production CORS allowlist before deployment.

## Syllabus coverage map

### Web fundamentals
- HTML document structure, CSS responsive layout and DOM-driven browser behavior.
- JavaScript ES6 modules, objects, arrays, callbacks, promises and async/await.
- Axios for API requests; JSON for API and topology import/export.
- npm scripts and package dependencies.

### Node.js fundamentals
- Node server entry point and CommonJS `require`/`module.exports`.
- Environment variables through dotenv; filesystem operations in upload handling.
- Express request/response lifecycle, middleware and error handling.
- EventEmitter in `server/services/packet.service.js`.
- Readable stream for JSON export in `server/routes/lab.routes.js`.
- npm scripts, dependencies and package.json.

### Frontend development / React
- React functional components, props, state, useEffect, useCallback and controlled inputs.
- Conditional rendering, lists/keys, React Router and API integration with Axios.
- Responsive CSS and reusable UI patterns.
- Dynamic frontend with API integration and error/empty states.

### Express and REST APIs
- Express setup, middleware, routing, route parameters and query parameters.
- GET/POST/PUT/DELETE CRUD endpoints.
- Request validation, error handling, CORS, authentication middleware and protected routes.
- JWT authentication, bcrypt password hashing, role field and login rate limiting.
- Multer JSON file upload and streamed JSON file download.
- Search, pagination and Mongoose text index.
- API examples:
  - `GET /api/health`
  - `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
  - `GET/POST /api/topologies`
  - `GET/PUT/DELETE /api/topologies/:id`
  - `POST /api/topologies/import`
  - `POST /api/lab/trace`
  - `GET /api/lab/export/:id`

### MongoDB and Mongoose
- MongoDB connection, Atlas-compatible URI, schemas, models and validation.
- CRUD, query filters, text index, timestamps and owner references.
- Models: User and Topology.

### Full-stack integration
- React + Express API integration, CORS, environment configuration and JWT storage.
- Authenticated requests, protected routes, full CRUD, file import/export, search and pagination.
- UX states, error messages, input validation and responsive layout.

## Important: honest scope boundaries
This is an educational full-stack implementation, not a production-hardened service. The project demonstrates the core syllabus topics listed above, but not every named ecosystem or deployment topic as a fully configured integration. In particular:
- PostgreSQL/MariaDB are not configured; this build uses MongoDB/Mongoose.
- Cloud object storage, SMTP/email delivery, OAuth providers, Redis, WebSockets, and a hosted deployment are not configured.
- `adminOnly` middleware and a role field are included; an admin management UI is not.
- File upload accepts JSON topology files only and enforces a 2 MB limit; production malware scanning/storage policy is not included.
- Jest and Supertest are included in dependencies, but a complete test suite still needs to be authored for each route and UI flow.
- Packet tracing simulates a topology graph in the application; it does not transmit real ICMP packets or implement the complete TCP/IP stack.

## Suggested viva/demo flow
1. Register and log in; explain bcrypt and JWT.
2. Build a topology, configure IP addresses and connect devices.
3. Trace a packet; explain BFS and the route result.
4. Save the topology; show MongoDB persistence and CRUD.
5. Search saved networks and explain query parameters and pagination.
6. Export/import a JSON topology; explain streams and file upload.
7. Open the Learning Guide and map each implementation to the syllabus.
