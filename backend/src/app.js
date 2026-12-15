const express = require("express")
const cookieParser = require("cookie-parser")
const {errorHandler} = require("./middlewares/errorHandler.middleware")
const authRouter = require("./routes/auth.router")
const carRouter = require("./routes/car.router")

const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.use("/api/cars",carRouter)


app.use(errorHandler)
module.exports = app