const db = require("../models");
const Enrollment = db.Enrollment;
const Participant = db.Participant;
const Class = db.Class;

exports.enroll = async (req, res) => {
  const { ParticipantId, ClassIds } = req.body;
  if (!ParticipantId || !ClassIds || ClassIds.length === 0) {
    return res
      .status(400)
      .send({ message: "ParticipantId and ClassIds are required." });
  }

  try {
    const enrollments = [];
    for (const ClassId of ClassIds) {
      const enrollment = await Enrollment.create({ ParticipantId, ClassId });
      enrollments.push(enrollment);
    }
    res
      .status(201)
      .send({
        message: "Enrollment(s) recorded successfully.",
        data: enrollments,
      });
  } catch (error) {
    res
      .status(500)
      .send({ message: error.message || "Failed to record enrollment." });
  }
};

exports.getClassesByParticipant = async (req, res) => {
  const ParticipantId = req.params.id;
  try {
    const participant = await Participant.findByPk(ParticipantId, {
      include: [
        {
          model: Class,
          through: { attributes: ["enrollment_date"] },
          attributes: ["id", "class_name", "instructor"],
        },
      ],
    });

    if (participant) {
      res.send(participant.Classes);
    } else {
      res
        .status(404)
        .send({ message: `Participant with id=${ParticipantId} not found.` });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error retrieving classes for participant." });
  }
};

exports.getParticipantsByClass = async (req, res) => {
  const ClassId = req.params.id;
  try {
    const classData = await Class.findByPk(ClassId, {
      include: [
        {
          model: Participant,
          through: { attributes: ["enrollment_date"] },
          attributes: ["id", "name", "email"],
        },
      ],
    });

    if (classData) {
      res.send(classData.Participants);
    } else {
      res.status(404).send({ message: `Class with id=${ClassId} not found.` });
    }
  } catch (error) {
    res
      .status(500)
      .send({ message: "Error retrieving participants for class." });
  }
};

exports.cancelEnrollment = async (req, res) => {
  const { ParticipantId, ClassId } = req.body;

  if (!ParticipantId || !ClassId) {
    return res
      .status(400)
      .send({
        message: "ParticipantId and ClassId are required for cancellation.",
      });
  }

  try {
    const num = await Enrollment.destroy({
      where: { ParticipantId: ParticipantId, ClassId: ClassId },
    });

    if (num > 0) {
      res.send({ message: "Enrollment successfully cancelled." });
    } else {
      res.status(404).send({ message: "Enrollment not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "Error cancelling enrollment." });
  }
};
