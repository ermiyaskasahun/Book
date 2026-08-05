/**
 * SERVER — process entry point.
 * Starts listening on a port. Keep this file tiny.
 */

const app = require("./app");
const config = require("./config");

app.listen(config.port, () => {
  console.log(`Books API running at http://localhost:${config.port}`);
  console.log(`API base:        http://localhost:${config.port}/api/v1/books`);
  console.log(`Swagger docs:    http://localhost:${config.port}/api-docs`);
  console.log(`Health check:    http://localhost:${config.port}/health`);
});
