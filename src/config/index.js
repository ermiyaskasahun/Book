/**
 * CONFIG — central place for settings (port, API prefix, etc.)
 * Why: avoid hardcoding values all over the app.
 */
module.exports = {
  port: process.env.PORT || 3000,
  apiPrefix: "/api",
  // Current public version. Old clients can keep using /api/v1 even if we add /api/v2 later.
  currentVersion: "v1",
};
