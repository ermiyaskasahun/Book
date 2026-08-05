# Books API — Node.js Teaching Project

A **small, real** Express project for students. No authentication. In-memory data (no database).

It teaches five topics at once:

1. Node.js folder structure  
2. REST API design best practices  
3. API versioning  
4. API documentation (Swagger / OpenAPI)  
5. Testing APIs (Jest + Supertest)

---

## Quick start

```bash
cd rest-api-teaching
npm install
npm start
```

| What | URL |
|------|-----|
| Health | http://localhost:3000/health |
| List books | http://localhost:3000/api/v1/books |
| Swagger UI | http://localhost:3000/api-docs |
| Run tests | `npm test` |

---

## 1. Folder structure (why each folder exists)

```
rest-api-teaching/
├── docs/
│   └── openapi.yaml          ← API documentation (contract)
├── src/
│   ├── server.js             ← starts the process (listen on port)
│   ├── app.js                ← builds Express app (imported by tests)
│   ├── config/               ← settings (port, /api prefix)
│   ├── routes/
│   │   ├── index.js          ← mounts versions: /v1, (future /v2)
│   │   └── v1/
│   │       └── books.routes.js
│   ├── controllers/          ← HTTP in/out only
│   ├── services/             ← business logic
│   ├── data/                 ← data store (here: memory; later: DB)
│   ├── middleware/           ← validation + errors
│   └── utils/                ← shared helpers (response shape)
└── tests/                    ← automated API tests
```

**Request flow (teach this on the board):**

```
Client → Route → Middleware (validate) → Controller → Service → Data
                                      ↓
                                   Response helper → Client
```

| Layer | Responsibility |
|-------|----------------|
| **Route** | Map URL + method to controller |
| **Middleware** | Validate / log / catch errors |
| **Controller** | Read `req`, call service, send `res` |
| **Service** | Business rules |
| **Data** | Read/write storage |

---

## 2. REST API design (best practices shown here)

Resource: **books** (noun, plural)

| Method | Path | Meaning | Status |
|--------|------|---------|--------|
| `GET` | `/api/v1/books` | List all | `200` |
| `GET` | `/api/v1/books/:id` | Get one | `200` / `404` |
| `POST` | `/api/v1/books` | Create | `201` |
| `PUT` | `/api/v1/books/:id` | Update | `200` / `404` |
| `DELETE` | `/api/v1/books/:id` | Delete | `204` / `404` |

**Practices baked into this project:**

- Use **nouns** (`/books`), not verbs (`/getBooks`)
- Correct **HTTP verbs** for actions
- Correct **status codes** (`201` create, `204` delete, `400` bad input, `404` missing)
- **Consistent JSON** shape:

```json
{ "success": true, "data": { ... } }
```

```json
{ "success": false, "error": { "message": "...", "details": [] } }
```

- Validate input **before** the controller runs

### Try it (PowerShell)

```powershell
# List
Invoke-RestMethod http://localhost:3000/api/v1/books

# Create
Invoke-RestMethod -Method POST -Uri http://localhost:3000/api/v1/books `
  -ContentType "application/json" `
  -Body '{"title":"Atomic Habits","author":"James Clear","year":2018}'

# Get one
Invoke-RestMethod http://localhost:3000/api/v1/books/1

# Update
Invoke-RestMethod -Method PUT -Uri http://localhost:3000/api/v1/books/1 `
  -ContentType "application/json" `
  -Body '{"title":"Clean Code (Updated)"}'

# Delete
Invoke-WebRequest -Method DELETE -Uri http://localhost:3000/api/v1/books/1
```

Or open **Swagger UI** and click **Try it out**.

---

## 3. API versioning

All book endpoints live under:

```text
/api/v1/books
```

**Why?** If you later change response fields in a breaking way, you add `/api/v2/books` and old apps keep working on `v1`.

See `src/routes/index.js` — it mounts `v1` and has a commented place for `v2`.

---

## 4. API documentation

- Spec file: `docs/openapi.yaml` (OpenAPI 3)
- Interactive UI: `/api-docs` (Swagger UI)

Students should learn: **docs describe the contract** — paths, bodies, status codes — so frontend and backend can work in parallel.

---

## 5. Testing APIs

```bash
npm test
```

Tests live in `tests/books.test.js` and use:

- **Jest** — test runner + assertions  
- **Supertest** — fake HTTP requests against `app` (no need to open a port)

What we assert:

- Status codes (`200`, `201`, `204`, `400`, `404`)
- Response body shape (`success`, `data`, `error`)
- That `/api/v1` works and unknown versions return `404`

---

## Classroom walkthrough (suggested order)

1. Show the **folder tree** and the request flow diagram above  
2. Open `books.routes.js` → map REST table to code  
3. Open `bookController.js` + `bookService.js` → separation of concerns  
4. Hit `/api-docs` → create a book live  
5. Break a field on purpose → show `400` validation  
6. Run `npm test` → show automated checks  
7. Discuss: “What would `/api/v2` look like if we renamed `year` to `publishedYear`?”

---

## Scripts

| Command | What it does |
|---------|----------------|
| `npm start` | Run the API |
| `npm run dev` | Run with auto-reload (`node --watch`) |
| `npm test` | Run API tests |

---

## What this project intentionally skips

- Authentication / JWT  
- Real database  
- Frontend  

Those can be a **next lesson** on top of this same structure.
