const jwt = require("jsonwebtoken")

function verifyToken(req,res,next){
    const authHeader = req.headers?.authorization
    const token = req.cookies?.token || (authHeader?.startsWith("Bearer ")?authHeader.split(" ")[1]:null)
    if(!token) return res.status(401).send({message:"Token Missing"})
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decoded
        return next()
    }
    catch(err){
        return res.status(401).send({message:"Token Invalid"})
    }

}

function verifyAdmin(req,res,next){
    const user = req.user
    if(!user) return res.status(401).send({message:"Unauthenticated"})
    if(user.role!=="admin") return res.status(403).send({message:"Access Denied, Admin Only"})
    return next()
}

module.exports = {verifyToken,verifyAdmin}