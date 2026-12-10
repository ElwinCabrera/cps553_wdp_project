const express = require('express')
const Media = require('../models/media_review_model')
const router = express.Router()


let isAuthenticated = (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect('login.html')
}


router.get("/find/:id", async (req, res) => {
    try {
        console.log("request: " + req)
        const media = await Media.ReviewModel.findById(req.params.id, req.session.userId)
        res.status(200).send(media[0]);
    } catch (error) {
        res.status(404).send({message: error.message})
    }
})

router.get('/all', async(req, res) => {
    try {
        console.log("request: " + req)
        const allMedia = await Media.ReviewModel.findAllByUserId(req.session.userId);
        res.status(200).send(allMedia);
    } catch (error) {
        res.status(404).send({message: error.message})
    }
})

router.get('/dashboard', isAuthenticated, async (req, res) => {
    let reviews = await Media.ReviewModel.findAllByUserId(req.session.userId)
    res.status(200).send(reviews);
})

router.post('/save', isAuthenticated, async (req, res) => {
    let {mediaId, ...mediaData} = req.body
    let userId = req.session.userId;

    console.log(mediaData)
    try {
        console.log("id2: " + mediaId)
        if(mediaId){
            await Media.ReviewModel.update(mediaId, userId, mediaData)
            console.log("updating: " + mediaData) 
        } else {
            await Media.ReviewModel.create(userId, mediaData)
        }
    } catch (error){
        res.status(404).send({message: error.message})
    }
    

    res.redirect('/dashboard.html')
})

router.get('/delete/:id', isAuthenticated, async (req, res) => {
    await Media.ReviewModel.delete(req.params.id, req.session.userId)
    res.redirect('/dashboard.html')
})

module.exports = router