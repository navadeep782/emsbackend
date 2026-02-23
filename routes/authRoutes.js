const express = require("express");
const router = express.Router();


const { register, login } = require("../controllers/authController");

router.get("/hello", (req,res)=>{
    res.send("HELLO AUTH");
});

router.post("/register", register);
router.post("/login", login);

module.exports = router;