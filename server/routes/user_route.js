const express = require('express')
const User = require('../models/user_model')
const router = express.Router()

let isAuthenticated = (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect('login.html')
}

router.get('/all', async(req, res) => {
    try {
        console.log("request: " + req)
        const allUsers = await User.UserModel.findAll();
        res.status(200).send(allUsers);
    } catch (error) {
        res.status(404).send({message: error.message})
    }
})



router.get('/me', isAuthenticated, async (req, res) => {
    let user = await User.UserModel.findById(req.session.userId);
    res.status(200).send(user);
})

router.put('/update', isAuthenticated, async (req, res) => {
    try {
        let {...data } = req.body;
        let userId = req.session.userId;
        // let userCheck = await User.UserModel.findById(userId);
        // if()
        console.log(data)
        await User.UserModel.update(userId, data.username, data.first_name, data.last_name);
        res.status(200).send({success: true, msg: "profile updated successfully"})
    } catch (err){
        res.status(500).send({success: false, error: err.message})
    }
})

router.post('/register', async (req, res) => {
    try {
        console.log("router got:" + req.body)
        const user = await User.UserModel.create(req.body)
        res.status(201).send({...user, password: undefined})
    } catch(err) {
        res.status(400).send({message: err.message})
    }
})

router.post('/login', async (req, res) => {
    console.log("user route got " + req.body)
    try {
        const user = await User.UserModel.validateLogin(req.body)
        if(user){
            req.session.userId = user.user_id
            //res.redirect(`/dashboard.html`)
            res.status(201).send({...user, password: undefined})
        }
    } catch(err) {
        //invalid username or password
        res.status(400).send({message: err.message})
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login.html');
});

module.exports = router;