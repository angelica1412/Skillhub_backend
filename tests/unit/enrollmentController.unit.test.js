const {
  enroll,
  getClassesByParticipant,
  cancelEnrollment,
} = require("../../src/controllers/enrollmentController");
const db = require("../../src/models");
const { mockResponse, mockRequest } = require("../utils/mockUtils");

const Enrollment = db.Enrollment;
const Participant = db.Participant;

describe("EnrollmentController Unit Tests", () => {
  const res = mockResponse();

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("ENROLL should record multiple enrollments and return 201", async () => {
    const req = mockRequest({ ParticipantId: 1, ClassIds: [10, 20] });
    Enrollment.create = jest.fn((data) => Promise.resolve({ id: 1, ...data }));

    await enroll(req, res);

    expect(Enrollment.create).toHaveBeenCalledTimes(2);
    expect(res.status).toHaveBeenCalledWith(201);
  });

  test("getClassesByParticipant should fetch and return class list", async () => {
    const req = mockRequest({}, { id: 1 });
    const mockClasses = [{ id: 10, class_name: "Design", Enrollment: {} }];
    const mockParticipant = { id: 1, name: "P1", Classes: mockClasses };

    Participant.findByPk = jest.fn().mockResolvedValue(mockParticipant);

    await getClassesByParticipant(req, res);
    expect(res.send).toHaveBeenCalledWith(mockClasses);
  });

  test("cancelEnrollment should delete the enrollment and return 200", async () => {
    const req = mockRequest({ ParticipantId: 1, ClassId: 10 });
    Enrollment.destroy = jest.fn().mockResolvedValue(1);

    await cancelEnrollment(req, res);

    expect(Enrollment.destroy).toHaveBeenCalledWith({
      where: { ParticipantId: 1, ClassId: 10 },
    });
    expect(res.send).toHaveBeenCalledWith({
      message: "Enrollment successfully cancelled.",
    });
  });
});
