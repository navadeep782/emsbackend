const express = require("express");
const router = express.Router();
const validateEmployee =
  require("../middleware/employeeValidation");
const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");
const authorizeRoles = require("../middleware/authorizeRolesMiddleware");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");



// Admin only
router.post("/create", verifyToken, authorizeRoles("ADMIN","HR"),validateEmployee, createEmployee);
router.put("/update/:id", verifyToken, authorizeRoles("ADMIN", "HR"), validateEmployee, updateEmployee);
router.delete("/delete/:id", verifyToken, authorizeRoles("ADMIN"), deleteEmployee);

// Logged in users
router.get("/", verifyToken, authorizeRoles("ADMIN", "HR", "EMPLOYEE"), getEmployees);
router.get("/:id", verifyToken, authorizeRoles("ADMIN", "HR", "EMPLOYEE"), getEmployeeById);


module.exports = router;