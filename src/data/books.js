/**
 * DATA LAYER (in-memory store)
 * In a real app this would be a database (MongoDB, PostgreSQL, etc.).
 * For teaching we keep it simple — no DB, no auth.
 */

let books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
  },
  {
    id: 2,
    title: "You Don't Know JS",
    author: "Kyle Simpson",
    year: 2015,
  },
];
let books= [
    {
      "id": 2,
      "title": "You Don't Know JS",
      "author": "Kyle Simpson",
      "year": 2015
    },
    {
      "id": 3,
      "title": "backend",
      "author": "James Clear",
      "year": 2018
    },
    {
      "id": 4,
      "title": "Atomic Habits",
      "author": "James Clear",
      "year": 2018
    }
  ]

let nextId = 3;

function getAll() {
  return books;
}

function getById(id) {
  return books.find((book) => book.id === id) || null;
}

function create(data) {
  const book = {
    id: nextId++,
    title: data.title,
    author: data.author,
    year: data.year,
  };
  books.push(book);
  return book;
}

function update(id, data) {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) return null;

  books[index] = {
    ...books[index],
    ...data,
    id, // never allow client to change the id
  };
  return books[index];
}

function remove(id) {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}

/** Reset store — used by tests so each test starts clean */
function reset(seed = []) {
  books = seed.map((book, i) => ({
    id: book.id ?? i + 1,
    title: book.title,
    author: book.author,
    year: book.year,
  }));
  nextId = books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  reset,
};
