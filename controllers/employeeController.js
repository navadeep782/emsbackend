// const Employee = require("../models/Employee");
// const Department = require("../models/Department");
const Employee = require("../models/Employee");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

exports.createEmployee = asyncHandler(async (req, res) => {
  try {
    console.log("Employee model type:", typeof Employee, "modelName:", Employee && Employee.modelName);

    const payload = { ...req.body, user: req.user && (req.user.id || req.user._id) };

    // prefer Model.create but fallback to new Model(...).save()
    let employee;
    if (Employee && typeof Employee.create === "function") {
      employee = await Employee.create(payload);
    } else if (typeof Employee === "function") {
      employee = await new Employee(payload).save();
    } else {
      throw new Error("Employee model is not available at runtime");
    }

    res.status(201).json({ message: "Employee created successfully", employee });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.error("createEmployee error:", error);
    res.status(500).json({ message: error.message });
  }
});

// console.log("Resolved Employee path:", require.resolve("../models/Employee"));
// console.log("Employee require output:", require("../models/Employee"));
// console.log("Module cache entry:", require.cache[require.resolve("../models/Employee")]?.exports);

// exports.getEmployees = async (req, res) => {
//     try {
//         const employees = await Employee
//             .find()
//             .populate("user", "name email role");

//         res.json(employees);

//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };


exports.getEmployees = asyncHandler(async (req, res) => {
  try {
    let { page, limit, search, department } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;

    const query = {};

    // department filter
    if (department) {
      query.department = department;
    }

    // ✅ search by user name
    if (search) {
      const users = await User.find({
        name: { $regex: search.trim(), $options: "i" }
      }).select("_id");
      console.log("Users found:", users);
      const userIds = users.map(u => u._id);

      query.user = { $in: userIds };
    }

    const skip = (page - 1) * limit;

    const employees = await Employee.find(query)
      .populate("user", "name email")
      .skip(skip)
      .limit(limit);

    const total = await Employee.countDocuments(query);

    res.status(200).json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      employees
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



exports.getEmployeeById =asyncHandler( async (req, res) => {
    try {
        const employee = await Employee
            .findById(req.params.id)
            .populate("user", "name email role")
            .populate("department", "name");

        if (!employee) {
          const error = new Error("Employee not found");
          error.statusCode = 404;
          throw error;
        }

        res.json(employee);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


exports.updateEmployee = asyncHandler(async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(employee);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})
;


exports.deleteEmployee = asyncHandler(async (req, res) => {
    try {
        await Employee.findByIdAndDelete(req.params.id);

        res.json({ message: "Employee deleted" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
