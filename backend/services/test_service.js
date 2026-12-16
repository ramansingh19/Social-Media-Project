const getTestMessage = async () => {
    return {
        application: "Socially",
        message: "Backend service is working successfully!",
        version: "1.0.0",
    };
};

module.exports = {
    getTestMessage,
};
