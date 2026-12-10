const express = require('express')
const Media = require('../models/review_model')
const router = express.Router()


let isAuthenticated = (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect('login.html')
}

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
    let {review_id, ...mediaData} = req.body
    let userId = req.session.userId;

    mediaData.is_series = mediaData.is_series === 'on' ? 1: 0;

    if(review_id){
        await Media.ReviewModel.update(review_id, userId, mediaData)
    } else {
        await Media.ReviewModel.create(userId, mediaData)
    }

    res.redirect('dashboard.html')
})

router.get('/delete/:id', isAuthenticated, async (req, res) => {
    await Media.ReviewModel.delete(req.params.id, req.session.userId)
    res.redirect('dashboard.html')
})

module.exports = router