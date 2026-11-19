const express = require("express")
const app = express()
require("dotenv").config()

const userRoutes = require("./server/routes/user_route")
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
    next();
})

app.use("/users", userRoutes)

//app.arguments(express.json())
app.use(express.json())

const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Server listening on localhost:${PORT}`))

