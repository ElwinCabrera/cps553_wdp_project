const express = require('express')
const User = require('../models/user_model')
const router = express.Router()


router.get('/getAllUsers', async(req, res) => {
    try {
        console.log("request: " + req)
        const users = await User.getAllUsers();
        res.status(200).send(users);
    } catch (error) {
        res.status(401).send({message: error.message})
    }
})

module.exports = router;