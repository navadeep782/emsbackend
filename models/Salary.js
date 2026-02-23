const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employe",
        required: true
    },

    baseSalary: {
        type: Number,
        required: true
    },

    bonus: {
        type: Number,
        default: 0
    },

    deductions: {
        type: Number,
        default: 0
    },

    month: {
        type: String,
        required: true
    },

    year: {
        type: Number,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Salary", salarySchema);