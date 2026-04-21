# Equipment Mesh - Completed Work Distribution (4 People)

## Scope of this document
This distribution is based on the current implemented code in the repository and maps completed work into 4 contributor buckets.

## Team distribution summary

| Person | Ownership area | Estimated completed share |
|---|---|---|
| Person 1 | Express backend (auth, data, APIs) | 30% |
| Person 2 | Spring backend (domain model + API prototype) | 20% |
| Person 3 | Frontend foundation (app shell, auth state, routing, shared hooks) | 20% |
| Person 4 | Frontend product features (catalog, inventory, borrow flow, requests, tracking pages) | 30% |

## Person 1 - Express backend engineer

### What this person completed
- Set up Node.js/Express service with CORS and JSON middleware.
- Designed and created SQLite schema for:
  - users
  - items
  - transfers
  - item_requests
- Implemented JWT authentication middleware and protected route access.
- Built authentication endpoints:
  - POST /api/auth/register (password hashing with bcrypt)
  - POST /api/auth/login
- Built item APIs:
  - GET /api/items/catalog
  - GET /api/items/user/:userId
  - POST /api/items
- Built transfer workflow APIs:
  - POST /api/transfers/request
  - POST /api/transfers/confirm/:transferId
  - GET /api/transfers/lent/:userId
  - GET /api/transfers/borrowed/:userId
  - GET /api/transfers/pending/borrower/:userId
- Built community request APIs:
  - GET /api/requests
  - POST /api/requests

### Evidence in code
- express-backend/server.js
- express-backend/package.json

## Person 2 - Spring backend engineer

### What this person completed
- Configured Gradle Spring Boot backend with Java 17 and required dependencies.
- Implemented core domain model entities and relationships:
  - User
  - Item
  - Transfer
- Implemented repositories for data access and filtered queries.
- Built prototype REST endpoints for:
  - item catalog
  - user inventory
  - transfer request and confirmation
  - lent and borrowed lists
- Added initial app data seeding for demo users and demo items.
- Added permissive development security configuration (all routes allowed for prototyping).
- Configured H2 in-memory DB and console.

### Evidence in code
- backend/build.gradle
- backend/src/main/java/com/example/backend/model/User.java
- backend/src/main/java/com/example/backend/model/Item.java
- backend/src/main/java/com/example/backend/model/Transfer.java
- backend/src/main/java/com/example/backend/repository/UserRepository.java
- backend/src/main/java/com/example/backend/repository/ItemRepository.java
- backend/src/main/java/com/example/backend/repository/TransferRepository.java
- backend/src/main/java/com/example/backend/controller/ItemController.java
- backend/src/main/java/com/example/backend/controller/TransferController.java
- backend/src/main/java/com/example/backend/config/DataSeeder.java
- backend/src/main/java/com/example/backend/config/SecurityConfig.java
- backend/src/main/resources/application.properties

## Person 3 - Frontend foundation engineer

### What this person completed
- Established React + TypeScript app bootstrap and routing architecture.
- Added protected route flow (login required for app pages).
- Implemented authentication context:
  - user and token state
  - login/logout methods
  - localStorage persistence and restore
- Implemented core data hooks for frontend-to-backend integration:
  - useMesh (catalog fetch + distance enrichment)
  - useUserMesh (inventory, lent, borrowed fetches)
- Integrated global providers:
  - Theme provider
  - Auth provider
- Integrated bottom navigation in protected application shell.

### Evidence in code
- frontend/src/main.tsx
- frontend/src/App.tsx
- frontend/src/context/AuthContext.tsx
- frontend/src/context/ThemeContext.tsx
- frontend/src/hooks/useMesh.ts
- frontend/src/hooks/useUserMesh.ts
- frontend/src/components/layout/BottomNav.tsx

## Person 4 - Frontend feature engineer

### What this person completed
- Built user-facing feature pages and flows:
  - Login page with geolocation prompt
  - Signup page with geolocation capture
  - Dashboard with summary stats and recent items
  - Catalog item discovery UI
  - Inventory management UI
  - Add Item listing form
  - Borrow Flow with QR scan/show modes
  - Lent Out tracking page
  - Borrowed tracking page
  - Community Requests board and request creation form
- Integrated QR libraries and scanner workflow for handoff confirmation.
- Connected feature pages to APIs and navigation actions.
- Implemented page-level styling and interaction patterns (multiple CSS page files).

### Evidence in code
- frontend/src/pages/Login.tsx
- frontend/src/pages/Signup.tsx
- frontend/src/pages/Dashboard.tsx
- frontend/src/pages/Catalog.tsx
- frontend/src/pages/Inventory.tsx
- frontend/src/pages/AddItem.tsx
- frontend/src/pages/BorrowFlow.tsx
- frontend/src/pages/LentOut.tsx
- frontend/src/pages/Borrowed.tsx
- frontend/src/pages/Requests.tsx
- frontend/src/pages/Catalog.css
- frontend/src/pages/Dashboard.css
- frontend/src/pages/Inventory.css
- frontend/src/pages/BorrowFlow.css
- frontend/src/pages/Login.css
- frontend/src/pages/Profile.css

## Notes
- This repository contains both a Spring backend and an Express backend implementation. Depending on which backend is used in deployment, ownership can be adjusted.
- Current frontend API base URL points to the Express backend host in multiple files.
- This is a completed-work distribution from code inspection, not a git-author attribution report.
