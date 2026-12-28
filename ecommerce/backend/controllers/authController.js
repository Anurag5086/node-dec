const User = require('../models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const joi = require('joi')

exports.registerUser = async (req, res) => {
    try{
        const { name, email, password, phoneNumber } = req.body

        const schema = joi.object({
            name: joi.string().min(2).max(50).trim().required(),
            email: joi.string().email().trim().lowercase().required(),
            password: joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]:;"'<>,.\/\\|~`]).{8,}$/).required(),
            phoneNumber: joi.string().min(10).max(10).regex(/^(?:\+91|91)?[6-9]\d{9}$/).trim().required(),
        })

        const { error } = schema.validate({ name, email, password, phoneNumber })
        if(error){
            return res.status(400).json({ success: false, message: "Invalid Input!", error })
        }

        const existingUserEmail = await User.findOne({ email })
        if(existingUserEmail){
            return res.status(400).json({ success: false, message: "Email already exists! Please use a different email address!" })
        }

        const existingUserPhone = await User.findOne({ phoneNumber })
        if(existingUserPhone){
            return res.status(400).json({ success: false, message: "Phone Number already exists! Please use a different phone number!" })
        }

        const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_SALT_COST_FACTOR))

        const newUser = await User.create({
            name,
            email,
            phoneNumber,
            password: hashedPassword
        })

        return res.status(201).json({ success: true, message: "User registered successfully!", user: newUser })
    }catch(err){
        return res.status(500).json({ success: false, message: "Internal server error!", error: err.message })
    }
}

exports.loginUser = async (req, res) => {
    try{
        const { email, password } = req.body

        const schema = joi.object({
            email: joi.string().email().trim().lowercase().required(),
            password: joi.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]:;"'<>,.\/\\|~`]).{8,}$/).required(),
        })

        const { error } = schema.validate({ email, password })
        if(error){
            return res.status(400).json({ success: false, message: "Invalid Input!", error })
        }

        const existingUserEmail = await User.findOne({ email })
        if(!existingUserEmail){
            return res.status(404).json({ success: false, message: "Email dosent exists! Please register!" })
        }

        const isMatch = await bcrypt.compare(password, existingUserEmail.password)
        if(!isMatch){
            return res.status(400).json({ success: false, message: "Incorrect password!" })
        }

        const user = existingUserEmail

        const token = jwt.sign({
            userId: user._id,
            role: user.role,
            email: user.email
        }, process.env.JWT_SECRET, { expiresIn: '1d' })

        return res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 24 * 60 * 60 * 1000
        }).status(200).json({ success: true, message: "Logged In Successfully!" })
    }catch(err){
        return res.status(500).json({ success: false, message: "Internal server error!", error: err.message })
    }
}