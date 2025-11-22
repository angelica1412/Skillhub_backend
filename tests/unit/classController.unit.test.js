const { create, findAll, update, delete: deleteClass } = require('../../src/controllers/classController');
const db = require('../../src/models');
const { mockResponse, mockRequest } = require('../utils/mockUtils');

const Class = db.Class;
const Enrollment = db.Enrollment;

describe('ClassController Unit Tests', () => {
    const res = mockResponse();

    afterEach(() => { jest.clearAllMocks(); });

    test('CREATE should return 201 and new class data', async () => {
        const req = mockRequest({ class_name: 'Test Class', instructor: 'Ins' });
        Class.create = jest.fn().mockResolvedValue(req.body);

        await create(req, res);
        expect(res.status).toHaveBeenCalledWith(201);
    });
    
    test('DELETE should delete enrollment and class, and return 200', async () => {
        const req = mockRequest({}, { id: 10 });
        
        Enrollment.destroy = jest.fn().mockResolvedValue(5); 
        Class.destroy = jest.fn().mockResolvedValue(1); 

        await deleteClass(req, res);
        expect(Enrollment.destroy).toHaveBeenCalledWith({ where: { ClassId: 10 } });
        expect(res.send).toHaveBeenCalledWith({ message: "Class deleted successfully!" });
    });
});