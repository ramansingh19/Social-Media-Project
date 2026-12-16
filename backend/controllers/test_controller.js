const testService = require("../services/test_service");
const ApiResponse = require("../utils/ApiResponse");

const getTest = async (req, res, next) => {
    try {
        const result = await testService.getTestMessage();

        return res.status(200).json(
            new ApiResponse(
                200,
                "Test API is working successfully",
                result
            )
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getTest,
};
