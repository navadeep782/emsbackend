const mongoose = require("mongoose");
// console.log("USER MODEL FILE LOADED");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["ADMIN", "EMPLOYEE","HR"],
        default: "EMPLOYEE"
    }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);