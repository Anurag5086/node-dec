const express = require('express')
const app = express()
const mongoose = require('mongoose')
const helmet = require('helmet')
const cors = require('cors')
const rateLimit = require('express-rate-limit')
require('dotenv').config()
const userRoutes = require('./routes/userRoutes')

const corsOptions = {
    origin: ['http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'PATCH'],
    credentials: true
}

const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 10,
    message: {
        success: false, 
        message: "Too many requests. Please try again!"
    }
})

app.use(express.json())
app.use(helmet())
app.use(cors(corsOptions))
app.use(limiter)
app.use('/api', userRoutes)

mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log('MongoDB Connected!'))
        .catch((err) => console.log('Failed to connect to DB!', err ))

app.listen(process.env.PORT, () => {
    console.log('Server is running at PORT: ', process.env.PORT)
})