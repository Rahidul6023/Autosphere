const express = require("express");
const upload = require("../middlewares/upload.middleware");
const { addCar, getAllCars, getCarById, updateCar,deleteCar,getTrendingCars,getAllBrands,getCarModelsByBrand } = require("../controllers/car.controller");
const { verifyToken, verifyAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", verifyToken, verifyAdmin,upload.array("images",10),addCar);
router.get("/", getAllCars);
router.get("/trending", getTrendingCars);
router.get("/brands", getAllBrands);
router.get("/:id", getCarById);
router.patch("/:id",verifyToken, verifyAdmin, updateCar);
router.delete("/:id",verifyToken, verifyAdmin, deleteCar);
router.get("/brands/:brand/models", getCarModelsByBrand);


module.exports = router;
