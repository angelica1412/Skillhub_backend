const mockResponse = () => {
    const res = {};
    res.status = jest.fn().mockReturnThis(); 
    res.send = jest.fn().mockReturnThis();
    res.json = jest.fn().mockReturnThis();
    return res;
};

const mockRequest = (body = {}, params = {}, query = {}) => {
    return { body, params, query };
};

module.exports = { mockResponse, mockRequest };