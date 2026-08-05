/**
 * SERVICE LAYER — business logic lives here.
 * Controllers call services; services talk to the data layer.
 * Why separate? Easy to swap in-memory store for a real database later.
 */

const booksData = require("../data/books");

function listBooks() {
  return booksData.getAll();
}

function getBook(id) {
  return booksData.getById(id);
}

function createBook(payload) {
  return booksData.create({
    title: payload.title.trim(),
    author: payload.author.trim(),
    year: payload.year,
  });
}

function updateBook(id, payload) {
  const existing = booksData.getById(id);
  if (!existing) return null;

  const patch = {};
  if (payload.title !== undefined) patch.title = payload.title.trim();
  if (payload.author !== undefined) patch.author = payload.author.trim();
  if (payload.year !== undefined) patch.year = payload.year;

  return booksData.update(id, patch);
}

function deleteBook(id) {
  return booksData.remove(id);
}

module.exports = {
  listBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
};
