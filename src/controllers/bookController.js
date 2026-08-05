/**
 * CONTROLLER — handles HTTP request/response only.
 * Does NOT contain business logic (that belongs in services).
 *
 * REST mapping for resource "books":
 *   GET    /books      → list
 *   GET    /books/:id  → get one
 *   POST   /books      → create
 *   PUT    /books/:id  → update
 *   DELETE /books/:id  → delete
 */

const bookService = require("../services/bookService");
const { success, fail } = require("../utils/response");

function listBooks(req, res) {
  const books = bookService.listBooks();
  return success(res, books);
}

function getBook(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return fail(res, "Book id must be a number", 400);
  }

  const book = bookService.getBook(id);
  if (!book) {
    return fail(res, `Book with id ${id} not found`, 404);
  }

  return success(res, book);
}

function createBook(req, res) {
  const book = bookService.createBook(req.body);
  // 201 Created — REST best practice for successful POST
  return success(res, book, 201);
}

function updateBook(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return fail(res, "Book id must be a number", 400);
  }

  const book = bookService.updateBook(id, req.body);
  if (!book) {
    return fail(res, `Book with id ${id} not found`, 404);
  }

  return success(res, book);
}

function deleteBook(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return fail(res, "Book id must be a number", 400);
  }

  const deleted = bookService.deleteBook(id);
  if (!deleted) {
    return fail(res, `Book with id ${id} not found`, 404);
  }

  // 204 No Content — REST best practice when delete succeeds and returns no body
  return res.status(204).send();
}

module.exports = {
  listBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
};
