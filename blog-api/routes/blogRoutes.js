const express = require('express')
const { getBlogById, getAllBlogs } = require('../controllers/blogControllers')
const router = express.Router()

router.get('/get-blog/:id', getBlogById) // Route parameters
router.get('/get-all-blogs', getAllBlogs) // Query Parameters

module.exports = router


// http://localhost:3000/api/get-blog/21