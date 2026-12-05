require("dotenv").config()
const carModel = require("../models/car.model")
const connectDB = require("../db/db")
const cars = require("./carsSeedData")
const mongoose = require("mongoose")

async function seedCars(){
    try{
        await connectDB()
        await carModel.insertMany(cars)
        console.log("Seeding Successful")
    }
    catch(err){
        console.log("Seeding failed")
    }
    finally{
        await mongoose.connection.close()
    }
}

seedCars()