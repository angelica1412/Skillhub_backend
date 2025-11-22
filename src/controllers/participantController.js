const db = require("../models");
const Participant = db.Participant;
const Enrollment = db.Enrollment;

exports.create = async (req, res) => {
  try {
    const participant = await Participant.create(req.body);
    res.status(201).send(participant);
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Failed to add participant." });
  }
};

exports.findAll = async (req, res) => {
  try {
    const participants = await Participant.findAll();
    res.send(participants);
  } catch (error) {
    res.status(500).send({ message: "Failed to retrieve participants." });
  }
};

exports.findOne = async (req, res) => {
  const id = req.params.id;
  try {
    const participant = await Participant.findByPk(id);
    if (participant) {
      res.send(participant);
    } else {
      res.status(404).send({ message: `Participant with id=${id} not found.` });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error retrieving participant with id=" + id });
  }
};

exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const [num] = await Participant.update(req.body, { where: { id: id } });
    if (num === 1) {
      res.send({ message: "Participant updated successfully." });
    } else {
      res.send({
        message: `Cannot update Participant with id=${id}. Maybe the body is empty or Participant was not found.`,
      });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error updating Participant with id=" + id });
  }
};

exports.delete = async (req, res) => {
  const id = req.params.id;
  try {
    await Enrollment.destroy({ where: { ParticipantId: id } });

    const num = await Participant.destroy({ where: { id: id } });
    if (num === 1) {
      res.send({ message: "Participant deleted successfully!" });
    } else {
      res.send({
        message: `Cannot delete Participant with id=${id}. Maybe Participant was not found.`,
      });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Could not delete Participant with id=" + id });
  }
};
