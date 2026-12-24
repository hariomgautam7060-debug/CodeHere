
const mongoose = require("mongoose");

const tokenBlocklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }
});

module.exports = mongoose.model(
    "TokenBlocklist",
    tokenBlocklistSchema
);
