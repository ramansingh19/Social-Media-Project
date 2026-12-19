const authService = require("../services/auth_service");
const ApiResponse = require("../utils/ApiResponse");

const register = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                "User registered successfully",
                user
            )
        );

    } catch (error) {
        next(error);
    }
};

module.exports = { register };