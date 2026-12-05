function errorHandler(err,req,res,next){
    console.log(err.message)
    if(!err.statusCode) return res.status(500).send({message:"Internal server error"})
    return res.status(err.statusCode).send({message:err.message})
}

module.exports = {errorHandler}