const express = require('express')
const User = require('../models/user_model')
const router = express.Router()


router.get('/getAllUsers', (req, res) => {
    try {
        const users = User.getAllUsers();
        res.statusCode(200).send(users);
    } catch (error) {
        res.statusCode(401).send({message: error.message})
    }
})

module.exports = router;