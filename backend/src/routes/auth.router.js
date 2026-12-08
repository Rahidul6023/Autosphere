const express = require("express")
const {registerUser,loginUser,registerAdmin,loginAdmin,logoutUser} = require("../controllers/auth.controller")
const {verifyToken} = require("../middlewares/auth.middleware")
const router = express.Router()

router.post("/register",registerUser)
router.post("/login",loginUser)
router.post("/admin/register",registerAdmin)

router.post("/logout",logoutUser)

module.exports = router