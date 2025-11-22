const { create, findAll, findOne, update, delete: deleteParticipant } = require('../../src/controllers/participantController');
const db = require('../../src/models');
const { mockResponse, mockRequest } = require('../utils/mockUtils');

const Participant = db.Participant;
const Enrollment = db.Enrollment; 

describe('ParticipantController Unit Tests', () => {
    const res = mockResponse();

    afterEach(() => { jest.clearAllMocks(); });

    test('CREATE should return 201 and new participant data', async () => {
        const req = mockRequest({ name: 'Test', email: 't@e.com' });
        Participant.create = jest.fn().mockResolvedValue(req.body);

        await create(req, res);
        expect(res.status).toHaveBeenCalledWith(201);
    });

    test('FINDALL should return list of participants', async () => {
        const mockData = [{ id: 1 }];
        Participant.findAll = jest.fn().mockResolvedValue(mockData);

        await findAll(mockRequest(), res);
        expect(res.send).toHaveBeenCalledWith(mockData);
    });
    
    test('DELETE should delete enrollment and participant, and return 200', async () => {
        const req = mockRequest({}, { id: 5 });
        Enrollment.destroy = jest.fn().mockResolvedValue(2);
        Participant.destroy = jest.fn().mockResolvedValue(1); 

        await deleteParticipant(req, res);
        expect(Enrollment.destroy).toHaveBeenCalledWith({ where: { ParticipantId: 5 } });
        expect(res.send).toHaveBeenCalledWith({ message: "Participant deleted successfully!" });
    });
});