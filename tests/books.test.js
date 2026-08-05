/**
 * API TESTS — Jest + Supertest
 *
 * Teaching points:
 * 1. We import `app` (not server) so tests do not need a real open port.
 * 2. We reset in-memory data before each test for isolation.
 * 3. We assert HTTP status codes AND response body shape.
 */

const request = require("supertest");
const app = require("../src/app");
const booksData = require("../src/data/books");

beforeEach(() => {
  booksData.reset([
    { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008 },
    { id: 2, title: "You Don't Know JS", author: "Kyle Simpson", year: 2015 },
  ]);
});

describe("GET /health", () => {
  test("returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("GET /api/v1/books", () => {
  test("lists all books", async () => {
    const res = await request(app).get("/api/v1/books");

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(2);
  });
});

describe("GET /api/v1/books/:id", () => {
  test("returns one book", async () => {
    const res = await request(app).get("/api/v1/books/1");

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Clean Code");
  });

  test("returns 404 when missing", async () => {
    const res = await request(app).get("/api/v1/books/999");

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});

describe("POST /api/v1/books", () => {
  test("creates a book (201)", async () => {
    const res = await request(app)
      .post("/api/v1/books")
      .send({ title: "Atomic Habits", author: "James Clear", year: 2018 });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.title).toBe("Atomic Habits");
  });

  test("rejects invalid body (400)", async () => {
    const res = await request(app).post("/api/v1/books").send({ title: "" });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.details.length).toBeGreaterThan(0);
  });
});

describe("PUT /api/v1/books/:id", () => {
  test("updates a book", async () => {
    const res = await request(app)
      .put("/api/v1/books/1")
      .send({ title: "Clean Code (2nd)" });

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe("Clean Code (2nd)");
    expect(res.body.data.author).toBe("Robert C. Martin");
  });

  test("returns 404 for unknown id", async () => {
    const res = await request(app)
      .put("/api/v1/books/999")
      .send({ title: "Nope" });

    expect(res.status).toBe(404);
  });
});

describe("DELETE /api/v1/books/:id", () => {
  test("deletes a book (204)", async () => {
    const res = await request(app).delete("/api/v1/books/1");
    expect(res.status).toBe(204);

    const list = await request(app).get("/api/v1/books");
    expect(list.body.data).toHaveLength(1);
  });
});

describe("API versioning", () => {
  test("v1 books route exists", async () => {
    const res = await request(app).get("/api/v1/books");
    expect(res.status).toBe(200);
  });

  test("unknown version returns 404", async () => {
    const res = await request(app).get("/api/v9/books");
    expect(res.status).toBe(404);
  });
});
