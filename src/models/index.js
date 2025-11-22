const sequelize = require("../config/database");
const Participant = require("./participant");
const Class = require("./class");
const Enrollment = require("./enrollment");

const db = {};
db.sequelize = sequelize;
db.Participant = Participant;
db.Class = Class;
db.Enrollment = Enrollment;

db.sequelize
  .sync({ force: true })
  .then(() => {
    console.log("Database synced successfully!");
  })
  .catch((err) => {
    console.error("Failed to sync database:", err);
  });

module.exports = db;
