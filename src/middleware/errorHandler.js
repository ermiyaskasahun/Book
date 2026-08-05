/**
 * ERROR HANDLER — last middleware in the chain.
 * Catches unexpected errors so the server does not crash silently.
 */

const { fail } = require("../utils/response");

function notFound(req, res) {
  return fail(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

function errorHandler(err, req, res, next) {
  console.error(err);
  return fail(res, err.message || "Internal server error", 500);
}

module.exports = { notFound, errorHandler };
