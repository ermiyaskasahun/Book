/**
 * APP — Express application (no listen here).
 * Separating app from server makes testing easy: tests import `app`,
 * they do not start a real network server.
 */

const path = require("path");
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const config = require("./config");
const apiRoutes = require("./routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Parse JSON bodies
app.use(express.json());

// Health check (not versioned — ops endpoint)
app.get("/health", (req, res) => {
  res.json({ status: "ok", version: config.currentVersion });
});

// API documentation (Swagger UI)
const swaggerDocument = YAML.load(path.join(__dirname, "../docs/openapi.yaml"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Versioned REST API: /api/v1/...
app.use(config.apiPrefix, apiRoutes);

// 404 + error handlers (must be last)
app.use(notFound);
app.use(errorHandler);

module.exports = app;
