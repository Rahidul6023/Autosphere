const carModel = require("../models/car.model")

async function getTrendingCars(req,res,next){
    try{
        const trendingCars = await carModel.find({views : {$gt:1000}}).limit(3)
        if(!trendingCars) return res.status(404).send({message:"No Trending Cars"})
        return res.status(200).send({
            message:"Request Successsful",
            trendingCars
        })
    }
    catch(err){
        next(err)
    }
}