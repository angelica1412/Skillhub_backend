const db = require("../models");
const Class = db.Class;
const Enrollment = db.Enrollment; 

exports.create = async (req, res) => {
  try {
    const classData = await Class.create(req.body);
    res.status(201).send(classData);
  } catch (error) {
    res.status(500).send({ message: error.message || "Failed to add class." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const classes = await Class.findAll();
    res.send(classes);
  } catch (error) {
    res.status(500).send({ message: "Failed to retrieve classes." });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const classData = await Class.findByPk(id);
    if (classData) {
      res.send(classData);
    } else {
      res.status(404).send({ message: `Class with id=${id} not found.` });
    }
  } catch (error) {
    res.status(500).send({ message: "Error retrieving class with id=" + id });
  }
};

exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const [num] = await Class.update(req.body, { where: { id: id } });
    if (num === 1) {
      res.send({ message: "Class updated successfully." });
    } else {
      res.send({
        message: `Cannot update Class with id=${id}. Maybe the body is empty or Class was not found.`,
      });
    }
  } catch (error) {
    res.status(500).send({ message: "Error updating Class with id=" + id });
  }
};

exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    await Enrollment.destroy({ where: { ClassId: id } });

    const num = await Class.destroy({ where: { id: id } });
    if (num === 1) {
      res.send({ message: "Class deleted successfully!" });
    } else {
      res.send({
        message: `Cannot delete Class with id=${id}. Maybe Class was not found.`,
      });
    }
  } catch (error) {
    res.status(500).send({ message: "Could not delete Class with id=" + id });
  }
};
