const express = require("express")
const cookieParser = require("cookie-parser")
const errorHandler = require("./middlewares/errorHandler.middleware")

const app = express()
app.use(express.json())
app.use(cookieParser())


app.use(errorHandler)
module.exports = app