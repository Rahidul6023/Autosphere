const carModel = require("../models/car.model");

async function addCar(req, res, next) {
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
            seller: req.user.id
        });

        await newCar.save();

        return res.status(201).json({
            message: "Car added successfully",
            car: newCar
        });

    } catch (error) {
        next(error);
    }
}

module.exports = { addCar };