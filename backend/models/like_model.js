const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        targetType: {
            type: String,
            enum: ["Post", "Comment"],
            required: true,
        },

        targetId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

likeSchema.index(
    { user: 1, targetType: 1, targetId: 1 },
    { unique: true }
);

likeSchema.index({ targetType: 1, targetId: 1 });

const Like = mongoose.model("Like", likeSchema);

module.exports = Like;
