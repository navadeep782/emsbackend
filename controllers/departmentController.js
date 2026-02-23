const Department = require("../models/Department");
const asyncHandler = require("../utils/asyncHandler");
const {
  createDepartmentSchema,
  updateDepartmentSchema
} = require("../validations/departmentValidation");


// CREATE
exports.createDepartment = asyncHandler(async (req, res) => {

  const { error } = createDepartmentSchema.validate(req.body);
  if (error)
    return res.status(400).json({ message: error.details[0].message });

  const existing = await Department.findOne({ name: req.body.name });

  if (existing)
    return res.status(400).json({ message: "Department already exists" });

  const department = await Department.create(req.body);

  res.status(201).json(department);
});


// GET ALL + SEARCH + PAGINATION
exports.getDepartments = asyncHandler(async (req, res) => {

  let { page = 1, limit = 5, search = "" } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  const query = {
    name: { $regex: search, $options: "i" }
  };

  const total = await Department.countDocuments(query);

  const departments = await Department.find(query)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  res.json({
    total,
    page,
    pages: Math.ceil(total / limit),
    departments
  });
});


// GET SINGLE
exports.getDepartmentById = asyncHandler(async (req, res) => {

  const dept = await Department.findById(req.params.id);

  if (!dept)
    return res.status(404).json({ message: "Department not found" });

  res.json(dept);
});


// UPDATE
exports.updateDepartment = asyncHandler(async (req, res) => {

  const { error } = updateDepartmentSchema.validate(req.body);
  if (error)
    return res.status(400).json({ message: error.details[0].message });

  const dept = await Department.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!dept)
    return res.status(404).json({ message: "Department not found" });

  res.json(dept);
});


// DELETE
exports.deleteDepartment = asyncHandler(async (req, res) => {

  const dept = await Department.findByIdAndDelete(req.params.id);

  if (!dept)
    return res.status(404).json({ message: "Department not found" });

  res.json({ message: "Department deleted" });
});