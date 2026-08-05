/**
 * ROUTE INDEX — mounts versioned APIs under /api
 *
 * Teaching point — API Versioning:
 *   /api/v1/...  → current stable API
 *   /api/v2/...  → future breaking changes (example below is a stub comment)
 *
 * Path versioning is the most common and easiest to teach.
 */

const express = require("express");
const booksV1 = require("./v1/books.routes");

const router = express.Router();

// Version 1
router.use("/v1/books", booksV1);

// Example for class discussion:
// router.use("/v2/books", require("./v2/books.routes"));

module.exports = router;
