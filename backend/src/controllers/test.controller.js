const userModel = require("../models/user.model")

async function userList(req,res){
    const users = await userModel.find({})
    if(!users) return res.status(201).send({message:"No user exists"})
    return res.status(200).send({
        message:"User List generated",
        users
    })
}

module.exports = {userList}