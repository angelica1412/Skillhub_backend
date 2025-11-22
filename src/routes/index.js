// src/routes/index.js
const participantRoutes = require("./participantRoutes");
const classRoutes = require("./classRoutes");
const enrollmentRoutes = require("./enrollmentRoutes");

module.exports = (app) => {
  app.use("/api/participants", participantRoutes);
  app.use("/api/classes", classRoutes);
  app.use("/api/enrollments", enrollmentRoutes);
};
