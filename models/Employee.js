const mongoose = require("mongoose");
console.log("Loading Employee model from", __filename);
const employeeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    employeeId: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String
    },

    address: {
        type: String
    },

    department: {
        // type: mongoose.Schema.Types.ObjectId,
        // ref: "Department"
        type: String,
        required: true
    },

    joiningDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

const EmployeeModel = mongoose.model("Employee", employeeSchema);
console.log("Employee model created:", typeof EmployeeModel, EmployeeModel && EmployeeModel.modelName);
module.exports = EmployeeModel;
//module.exports = mongoose.model("Employee", employeeSchema);