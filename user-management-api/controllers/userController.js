const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const joi = require('joi')

exports.registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body

        const schema = joi.object({
            name: joi.string().min(3).max(50).trim().required(),
            email: joi.string().trim().lowercase().regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/).required(),
            password: joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]:;"'<>,.\/\\|~`]).{8,}$/).required()
        })

        const { error } = schema.validate({ name, email, password })
        if(error){
            return res.status(400).json({ success: false, message: "Invalid Input!" })
        }

        const user = await User.findOne({ email })
        if(user){
            return res.status(400).json({ success: false, message: "Email already registered, please login!" })
        }

        const hashedPassword = await bcrypt.hash(password, parseInt(process.env.SALT_ROUNDS))

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({ success: true, message: "User registered successfully!" })
    }catch(err){
        res.status(500).json({ success: false, message: 'Internal Server Error!', error: err.message })
    }
}

exports.loginUser = async (req, res) => {
    try{
        const { email, password } = req.body

        const schema = joi.object({
            email: joi.string().trim().lowercase().regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/).required(),
            password: joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]:;"'<>,.\/\\|~`]).{8,}$/).required()
        })

        const { error } = schema.validate({ email, password })
        if(error){
            return res.status(400).json({ success: false, message: "Invalid Input!" })
        }

        const user = await User.findOne({ email })
        if(!user){
            return res.status(404).json({ success: false, message: "Email not registered, please register!" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).json({ success: false, message: "Incorrect password!" })
        }

        const token = jwt.sign({
            userId: user._id,
            role: user.role
        }, process.env.JWT_SECRET, { expiresIn: '1d' })

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 24 * 60 * 60 * 1000
        }).status(200).json({ success: true, message: "Logged In Successfully!" })
    }catch(err){
        res.status(500).json({ success: false, message: 'Internal Server Error!', error: err.message })
    }
}