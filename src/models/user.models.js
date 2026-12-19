const mongoose = require('mongoose');

// schema of a user when it register itself in following way
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    }
})

// create a model of user that follows the above schema
const userModel = mongoose.model('user', userSchema);

module.exports = userModel;