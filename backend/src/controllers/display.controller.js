const carModel = require("../models/car.model")

async function getTrendingCars(req,res,next){
    try{
        const trendingCars = await carModel.find({views : {$gt:1000}})
        if(!trendingCars) return res.status(404).send({message:"No Trending Cars"})
    }
    catch(err){
        next(err)
    }
}