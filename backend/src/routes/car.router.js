const express = require("express");
const { addCar, getAllCars, getCarById } = require("../controllers/car.controller");
const { verifyToken, verifyAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", verifyToken, verifyAdmin, addCar);
router.get("/", getAllCars);
router.get("/:id", getCarById);

module.exports = router;
