const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

async function registerUser(req,res){
    try{
        const {username,email,password} = req.body
        if(!username||!email||!password) return res.status(400).send({message:"All Fields are Requried"})
        const userAlreadyExists = await userModel.findOne({
            $or:[
                {username},
                {email}
            ]
        })

        if(userAlreadyExists) return res.status(409).send({message:"User Already Exists"})
        
        const hashedPass = await bcrypt.hash(password,10)
        const user = await userModel.create({username,email,password:hashedPass,role:"user"})
        const token = jwt.sign({
            id: user._id,
            role: "user"
        },
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        )
        res.cookie("token",token,{
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite:"strict"
        })
        res.status(201).send({
            message: "User Successfully Created",
            user:{
                id:user._id,
                username: user.username,
                email: user.email,
                role:user.role
            }
        })
    }catch(err){
        console.error("Registraion Failed\nError: " + err)
        return res.status(500).send({message:"Internal Sever Error"})
    }
}

module.exports = {registerUser}