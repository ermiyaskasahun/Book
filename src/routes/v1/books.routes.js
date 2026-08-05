/**
 * V1 ROUTES — version 1 of the Books API.
 *
 * URL pattern (versioning in the path — clear for students):
 *   /api/v1/books
 *
 * Later you can add routes/v2/books.routes.js with different shapes
 * without breaking old clients that still call /api/v1/...
 */

const express = require("express");
const bookController = require("../../controllers/bookController");
const {
  validateCreateBook,
  validateUpdateBook,
} = require("../../middleware/validateBook");

const router = express.Router();

router.get("/", bookController.listBooks);
router.get("/:id", bookController.getBook);
router.post("/", validateCreateBook, bookController.createBook);
router.put("/:id", validateUpdateBook, bookController.updateBook);
router.delete("/:id", bookController.deleteBook);

module.exports = router;
