const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const helmet = require('helmet')
require('dotenv').config()
const authRoutes = require('./routes/authRoutes')

app.use(express.json())
app.use(cookieParser())
app.use(cors())
app.use(helmet())
app.use('/api/auth', authRoutes)

mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log('MongoDB Connected!'))
        .catch((err) => console.log('Error connecting to MongoDB!', err ))

app.listen(process.env.PORT, () => {
    console.log('Server is running at PORT: ', process.env.PORT)
})