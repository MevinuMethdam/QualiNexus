// backend/models/User.js

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true, 
        trim: true      
    },
    email: {
        type: String,
        required: true,
        unique: true, 
        trim: true,
        lowercase: true 
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['Client', 'Developer'], 
        required: true
    },
    isVetted: {
        type: Boolean,
        default: false 
    },
    // LinkedIn profile like, will be add fields (skills, education) 
    profile: {
        fullName: String,
        bio: String,
        skills: [String] 
    }

}, {
    timestamps: true 
});

module.exports = mongoose.model('User', UserSchema);