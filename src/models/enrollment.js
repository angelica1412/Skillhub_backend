const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Participant = require("./participant");
const Class = require("./class");

const Enrollment = sequelize.define(
  "Enrollment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    enrollment_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  },
  {
    tableName: "enrollments",
    timestamps: false,
  }
);

Participant.belongsToMany(Class, {
  through: Enrollment,
  foreignKey: "ParticipantId",
});
Class.belongsToMany(Participant, {
  through: Enrollment,
  foreignKey: "ClassId",
});

Enrollment.belongsTo(Participant, { foreignKey: "ParticipantId" });
Enrollment.belongsTo(Class, { foreignKey: "ClassId" });

module.exports = Enrollment;
