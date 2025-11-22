const db = require('./src/models');

beforeAll(async () => {
  try {
    await db.sequelize.sync({ force: true });
    console.log("Database reset and ready for testing.");
  } catch (error) {
    console.error("Failed to set up database for test:", error);
    process.exit(1);
  }
});

afterAll(async () => {
  await db.sequelize.close();
});