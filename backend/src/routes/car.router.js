const express = require("express");
const { addCar, getAllCars, getCarById, updateCar,deleteCar,getTrendingCars,getAllBrands,getCarModelsByBrand } = require("../controllers/car.controller");
const { verifyToken, verifyAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", verifyToken, verifyAdmin, addCar);
router.get("/", getAllCars);
router.get("/:id", getCarById);
router.update("/:id", updateCar);
router.delete("/:id", deleteCar);
router.get("/trending", getTrendingCars);
router.get("/brands", getAllBrands);
router.get("/:brand", getCarModelsByBrand);


module.exports = router;
