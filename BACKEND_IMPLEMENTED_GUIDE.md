# Backend Implementation Guide (What Is Built and What Each Part Does)

This guide explains the backend code currently implemented in your project so you can learn each piece quickly.

## 1) Backend architecture in this project

Your repository currently has two backend implementations:

- Spring Boot backend in [backend](backend)
- Express + SQLite backend in [express-backend](express-backend)

Important practical note:
- The frontend currently calls the Express backend API URL (`http://192.168.137.123:8080/api`) in multiple frontend files.
- So for actual app behavior right now, Express is the active runtime backend path.

---

## 2) Spring Boot backend (prototype/domain backend)

### 2.1 Build and runtime config

File: [backend/build.gradle](backend/build.gradle)

What it does:
- Configures a Java 17 Spring Boot app.
- Adds dependencies for:
  - web MVC
  - JPA data access
  - Spring Security
  - OAuth client
  - H2 in-memory database
- Enables JUnit platform for tests.

Key learning:
- This is the project-level dependency and build definition. If a feature needs a new library, this is where it is added.

### 2.2 Application properties

File: [backend/src/main/resources/application.properties](backend/src/main/resources/application.properties)

What it does:
- Sets app name.
- Configures H2 in-memory DB (`jdbc:h2:mem:meshdb`).
- Enables Hibernate auto schema update.
- Enables H2 console at `/h2-console`.
- Sets server port `8080`.
- Contains placeholder OAuth properties used in dev.

Key learning:
- This file controls environment-level behavior: DB URL, SQL logging, port, console access.

### 2.3 Security config

File: [backend/src/main/java/com/example/backend/config/SecurityConfig.java](backend/src/main/java/com/example/backend/config/SecurityConfig.java)

What it does:
- Disables CSRF.
- Permits all requests (`anyRequest().permitAll()`).

Key learning:
- This is a development/prototyping setup, not production security.

### 2.4 Seed data config

File: [backend/src/main/java/com/example/backend/config/DataSeeder.java](backend/src/main/java/com/example/backend/config/DataSeeder.java)

What it does:
- Inserts sample users and items at startup.
- Creates initial catalog data for demo/testing.

Key learning:
- Seeder helps frontend/testing teams work without manually creating initial data.

### 2.5 Domain models (JPA entities)

Files:
- [backend/src/main/java/com/example/backend/model/User.java](backend/src/main/java/com/example/backend/model/User.java)
- [backend/src/main/java/com/example/backend/model/Item.java](backend/src/main/java/com/example/backend/model/Item.java)
- [backend/src/main/java/com/example/backend/model/Transfer.java](backend/src/main/java/com/example/backend/model/Transfer.java)

What they do:
- `User`: identity and profile fields (name/email/block/room/trust/avatar).
- `Item`: item metadata and listing constraints (public/private, trustRequired, pricing).
- `Transfer`: borrowing handshake state between owner and borrower for an item.

Key learning:
- These classes define your core data model and DB table mapping via `@Entity`.

### 2.6 Repositories (data access layer)

Files:
- [backend/src/main/java/com/example/backend/repository/UserRepository.java](backend/src/main/java/com/example/backend/repository/UserRepository.java)
- [backend/src/main/java/com/example/backend/repository/ItemRepository.java](backend/src/main/java/com/example/backend/repository/ItemRepository.java)
- [backend/src/main/java/com/example/backend/repository/TransferRepository.java](backend/src/main/java/com/example/backend/repository/TransferRepository.java)

What they do:
- Extend `JpaRepository` to provide CRUD.
- Add query methods like:
  - public available catalog items
  - user inventory by owner id
  - transfer lookup by transferId
  - lent/borrowed transfers by user and status

Key learning:
- Spring derives SQL queries from method names, reducing boilerplate.

### 2.7 Controllers (REST layer)

Files:
- [backend/src/main/java/com/example/backend/controller/ItemController.java](backend/src/main/java/com/example/backend/controller/ItemController.java)
- [backend/src/main/java/com/example/backend/controller/TransferController.java](backend/src/main/java/com/example/backend/controller/TransferController.java)

What they do:
- `ItemController`:
  - `GET /api/items/catalog`: returns public available items
  - `GET /api/items/user/{userId}`: returns items owned by user
  - `POST /api/items`: creates item with default `Available` status
- `TransferController`:
  - `POST /api/transfers/request`: creates borrow request with generated transferId
  - `POST /api/transfers/confirm/{transferId}`: confirms handshake and activates transfer
  - `GET /api/transfers/lent/{userId}`: active lent items
  - `GET /api/transfers/borrowed/{userId}`: active borrowed items

Key learning:
- Controllers map HTTP requests to business operations and repository calls.

### 2.8 Main application entry

File: [backend/src/main/java/com/example/backend/BackendApplication.java](backend/src/main/java/com/example/backend/BackendApplication.java)

What it does:
- Standard Spring Boot entrypoint (`main` method + `@SpringBootApplication`).

---

## 3) Express backend (currently used API backend)

### 3.1 Dependencies and runtime

File: [express-backend/package.json](express-backend/package.json)

What it does:
- Defines Express backend dependencies:
  - `express` for HTTP server
  - `sqlite3` for local database
  - `bcryptjs` for password hashing
  - `jsonwebtoken` for auth tokens
  - `cors` for cross-origin frontend calls
  - `multer` (installed, currently not heavily used in routes shown)

### 3.2 Server bootstrap and middleware

File: [express-backend/server.js](express-backend/server.js)

What it does:
- Creates Express app.
- Enables CORS and JSON parsing.
- Defines JWT secret.
- Opens SQLite DB (`mesh.db`).
- Starts server on `0.0.0.0:8080`.

Key learning:
- This file contains almost the full backend: schema creation, middleware, and all routes.

### 3.3 Database schema creation (SQLite)

File: [express-backend/server.js](express-backend/server.js)

Tables created:
- `users`
- `items`
- `transfers`
- `item_requests`

What this does:
- Creates all necessary tables if they do not exist.
- Establishes foreign-key relationships between users/items/transfers.

Key learning:
- This is your persistence layer in raw SQL for the Express backend.

### 3.4 Authentication middleware

File: [express-backend/server.js](express-backend/server.js)

What it does:
- Reads `Authorization: Bearer <token>` header.
- Verifies JWT.
- Attaches decoded user payload to `req.user`.
- Blocks unauthorized/invalid token requests.

Key learning:
- Any protected route depends on this middleware for user identity.

### 3.5 Auth routes

File: [express-backend/server.js](express-backend/server.js)

Implemented routes:
- `POST /api/auth/register`
  - Hashes password using bcrypt
  - Inserts user in DB
  - Returns JWT + user object
- `POST /api/auth/login`
  - Looks up user by email
  - Compares password hash
  - Returns JWT + user object

Key learning:
- Registration and login are fully implemented and integrated with JWT sessions.

### 3.6 Item routes

File: [express-backend/server.js](express-backend/server.js)

Implemented routes:
- `GET /api/items/catalog` (protected)
  - Returns public and available items
  - Joins owner details (name/block/trustScore/lat/lng)
  - Reshapes output to nested `owner` object
- `GET /api/items/user/:userId` (protected)
  - Returns user-owned items
- `POST /api/items` (protected)
  - Creates new item for authenticated owner

Key learning:
- This powers catalog browsing and user inventory features in frontend.

### 3.7 Transfer (borrow handshake) routes

File: [express-backend/server.js](express-backend/server.js)

Implemented routes:
- `POST /api/transfers/request` (protected)
  - Creates pending transfer request with generated transferId
- `POST /api/transfers/confirm/:transferId` (protected)
  - Confirms transfer only if scanner is the owner
  - Marks transfer `active`
  - Updates item status to `Lent Out`
- `GET /api/transfers/lent/:userId` (protected)
  - Active transfers where user is owner
- `GET /api/transfers/borrowed/:userId` (protected)
  - Active transfers where user is borrower
- `GET /api/transfers/pending/borrower/:userId` (protected)
  - Pending transfers for borrower (used to show QR)

Key learning:
- This is the core lifecycle for borrowing flow and QR confirmation.

### 3.8 Community request board routes

File: [express-backend/server.js](express-backend/server.js)

Implemented routes:
- `GET /api/requests` (protected)
  - Returns open community requests with requester details
- `POST /api/requests` (protected)
  - Creates a new request for an item user needs

Key learning:
- This powers the “Community Board / Ask the Mesh” feature.

---

## 4) Backend API map (quick reference)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Items
- `GET /api/items/catalog`
- `GET /api/items/user/:userId`
- `POST /api/items`

### Transfers
- `POST /api/transfers/request`
- `POST /api/transfers/confirm/:transferId`
- `GET /api/transfers/lent/:userId`
- `GET /api/transfers/borrowed/:userId`
- `GET /api/transfers/pending/borrower/:userId`

### Requests
- `GET /api/requests`
- `POST /api/requests`

---

## 5) How to mentally understand the backend flow

1. User signs up or logs in and receives JWT.
2. JWT is sent in Authorization header for protected APIs.
3. User browses catalog or adds items.
4. Borrower creates transfer request (`pending`).
5. Owner scans borrower QR and confirms transfer (`active`).
6. Item status moves to `Lent Out`.
7. Lent/Borrowed screens read active transfers.
8. Community requests are posted and listed via request board APIs.

---

## 6) Current implementation status notes

- Spring backend is implemented as a parallel prototype/domain backend.
- Express backend has the broader implemented route set and is currently aligned with frontend calls.
- Security is basic dev-level in Spring and token-based in Express.
- Core borrowing workflow is implemented end-to-end in Express + frontend integration.

---

## 7) Suggested learning order

1. Read [express-backend/server.js](express-backend/server.js) top to bottom.
2. Focus first on auth + middleware, then items, then transfers.
3. Compare with frontend calls in hooks/pages to see end-to-end mapping.
4. After that, review Spring model/repository/controller layers to learn structured Java backend architecture.
