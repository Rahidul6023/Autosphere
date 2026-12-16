const carModel = require("../models/car.model");
const { uploadImages, deleteImages } = require("../services/imagekit.service");

async function addCar(req, res, next) {

    let uploadedImages = []
    try {
        const {
            brand,
            model,
            variant,
            manufacturingYear,
            price,
            isNegotiable,
            specifications,
            condition,
            location,
            description
        } = req.body;

        if (
            !brand ||
            !model ||
            !manufacturingYear ||
            price === undefined ||
            !specifications ||
            !condition ||
            !location ||
            !description
        ) {
            const error = new Error("Required fields are missing");
            error.statusCode = 400;
            throw error;
        }

        uploadedImages = await uploadImages(req.files);

        const newCar = new carModel({
            brand,
            model,
            variant,
            manufacturingYear,
            price,
            isNegotiable,
            specifications,
            condition,
            location,
            description,
            images: uploadedImages,
            seller: req.user.id
        });

        await newCar.save();

        return res.status(201).json({
            message: "Car added successfully",
            car: newCar
        });

    } catch (error) {
        if (uploadedImages.length > 0) {
            await deleteImages(uploadedImages);
        }
        next(error);
    }
}

async function getAllCars(req, res, next) {
    try {
        const cars = await carModel.find();

        return res.status(200).json({
            message: "Cars fetched successfully",
            totalCars: cars.length,
            cars
        });

    } catch (error) {
        next(error);
    }
}

async function getCarById(req, res, next) {
    try {
        const { id } = req.params;

        const car = await carModel.findById(id);

        if (!car) {
            const error = new Error("Car not found");
            error.statusCode = 404;
            throw error;
        }

        return res.status(200).json({
            message: "Car fetched successfully",
            car
        });

    } catch (error) {
        next(error);
    }
}

async function updateCar(req, res, next) {
    try {
        const { id } = req.params;

        const updatedCar = await carModel.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedCar) {
            const error = new Error("Car not found");
            error.statusCode = 404;
            throw error;
        }

        return res.status(200).json({
            message: "Car updated successfully",
            car: updatedCar
        });

    } catch (error) {
        next(error);
    }
}

async function deleteCar(req, res, next) {
    try {
        const { id } = req.params;

        const deletedCar = await carModel.findByIdAndDelete(id);

        if (!deletedCar) {
            const error = new Error("Car not found");
            error.statusCode = 404;
            throw error;
        }

        return res.status(200).json({
            message: "Car deleted successfully",
            car: deletedCar
        });

    } catch (error) {
        next(error);
    }
}

async function getTrendingCars(req, res, next) {
    try {
        const cars = await carModel.find({
            isFeatured: true
        });

        return res.status(200).json({
            message: "Trending cars fetched successfully",
            totalCars: cars.length,
            cars
        });

    } catch (error) {
        next(error);
    }
}

async function getAllBrands(req, res, next) {
    try {
        const brands = await carModel.distinct("brand");

        return res.status(200).json({
            message: "Brands fetched successfully",
            totalBrands: brands.length,
            brands
        });

    } catch (error) {
        next(error);
    }
}


async function getCarModelsByBrand(req, res, next) {
    try {
        const { brand } = req.params;

        const models = await carModel.distinct("model", {
            brand: { $regex: new RegExp(`^${brand}$`, "i") }
        });

        return res.status(200).json({
            message: "Car models fetched successfully",
            brand,
            totalModels: models.length,
            models
        });

    } catch (error) {
        next(error);
    }
}

module.exports = { addCar, getAllCars, getCarById ,updateCar,deleteCar,getTrendingCars,getAllBrands,getCarModelsByBrand};