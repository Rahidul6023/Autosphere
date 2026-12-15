const express = require("express");
const { addCar } = require("../controllers/car.controller");
const { verifyToken, verifyAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/create-car", verifyToken, verifyAdmin, addCar);

module.exports = router;
