const express = require("express")
const {registerUser,loginUser,registerAdmin,loginAdmin,logoutUser} = require("../controllers/auth.controller")
const {userList} = require("../controllers/test.controller")

const {verifyToken,verifyAdmin} = require("../middlewares/auth.middleware")
const router = express.Router()

router.get("/user-list",verifyToken,verifyAdmin,userList)

module.exports = router