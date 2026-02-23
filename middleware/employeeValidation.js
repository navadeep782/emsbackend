const employeeValidation = (req, res, next) => {
    const { name, email, department } = req.body;
  
    if (!name || !email || !department) {
      return res.status(400).json({
        message: "Missing required employee fields",
      });
    }
  
    next();
  };
  
  module.exports = employeeValidation;