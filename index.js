const express = require("express")
const session = require("express-session")
const path = require("path")
const userRoutes = require("./server/routes/user_route")
const mediaRoutes = require("./server/routes/media_review_route")
const userModel = require("./server/models/user_model")
const mediaModel = require("./server/models/media_review_model")
require("dotenv").config()


const app = express()
app.use(express.json())





app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
    next();
})

app.use(session({
    secret: 'shhh-this-is-a-secret',
    resave: false,
    saveUninitialized: false
}))


app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res) {
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'))
})

//app.use('/', (req, res ) => res.redirect("/public/index.html"))



mediaModel.createTable();
userModel.createTable();

app.use("/user", userRoutes)
app.use("/media", mediaRoutes)







const PORT = process.env.PORT || 3000

app.listen(PORT, () => console.log(`Server listening on localhost:${PORT}`))

