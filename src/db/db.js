// acquire mongoose to connect nodejs with mongodb
const mongoose = require('mongoose');
// acquire dotenv to read env file data
require('dotenv').config();

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    } catch(error) {
        console.error("Error: ", error);
    }
}

module.exports = connectDB;