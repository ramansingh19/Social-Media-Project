const { z } = require("zod");

const passwordSchema = z
    .string()
    .min(8, "Password must contain at least 8 characters")
    .regex(
        /[A-Z]/,
        "Password must contain at least one uppercase letter"
    )
    .regex(
        /[0-9]/,
        "Password must contain at least one number"
    );

const registerSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, "Full name must contain at least 2 characters"),

    username: z
        .string()
        .trim()
        .min(3, "Username must contain at least 3 characters")
        .max(30, "Username cannot exceed 30 characters"),

    email: z
        .string()
        .trim()
        .email("Please enter a valid email address"),

    password: passwordSchema,
});

module.exports = {
    registerSchema,
    passwordSchema,
};
