/**
 * MIDDLEWARE — runs BEFORE the controller.
 * Here we validate the request body so controllers stay clean.
 */

const { fail } = require("../utils/response");

function validateCreateBook(req, res, next) {
  const { title, author, year } = req.body;
  const errors = [];

  if (!title || typeof title !== "string" || !title.trim()) {
    errors.push("title is required and must be a non-empty string");
  }
  if (!author || typeof author !== "string" || !author.trim()) {
    errors.push("author is required and must be a non-empty string");
  }
  if (year === undefined || typeof year !== "number" || year < 1000) {
    errors.push("year is required and must be a number >= 1000");
  }

  if (errors.length) {
    return fail(res, "Validation failed", 400, errors);
  }

  next();
}

function validateUpdateBook(req, res, next) {
  const { title, author, year } = req.body;
  const errors = [];

  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    errors.push("title must be a non-empty string");
  }
  if (author !== undefined && (typeof author !== "string" || !author.trim())) {
    errors.push("author must be a non-empty string");
  }
  if (year !== undefined && (typeof year !== "number" || year < 1000)) {
    errors.push("year must be a number >= 1000");
  }

  if (title === undefined && author === undefined && year === undefined) {
    errors.push("provide at least one field: title, author, or year");
  }

  if (errors.length) {
    return fail(res, "Validation failed", 400, errors);
  }

  next();
}

module.exports = { validateCreateBook, validateUpdateBook };
