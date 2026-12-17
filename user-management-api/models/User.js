const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is a required field! Please enter name!'],
        minlength: [3, "Name should be atleast 3 chars long!"],
        maxlength: [50, "Name should be at max 50 chars long!"],
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email address"],
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        match: [/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+\-={}[\]:;"'<>,.\/\\|~`]).{8,}$/, 'Password should be in the correct format!']
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    }
}, { timestamps: true })

module.exports = mongoose.model('users', userSchema)