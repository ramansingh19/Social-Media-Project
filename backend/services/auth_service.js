const User = require("../models/user_model");
const bcrypt = require("bcryptjs");
const ApiError = require("../utils/ApiError");

const registerUser = async (userData) => {
    const { fullName, username, email, password } = userData;

    // 1. Check if username or email already exists
    const existingUser = await User.findOne({
        $or: [
            { email },
            { username }
        ]
    });

    if (existingUser) {
        if (existingUser.email === email) {
            throw new ApiError(409, "Email is already registered");
        }

        if (existingUser.username === username) {
            throw new ApiError(409, "Username is already taken");
        }
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 3. Create new user
    const user = await User.create({
        fullName,
        username,
        email,
        password: hashedPassword
    });

    // 4. Return user without password
    const createdUser = await User.findById(user._id);

    return createdUser;
};

module.exports = { registerUser };