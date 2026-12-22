const mongoose = require('mongoose');

// schema of a note
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: String
})

// model of a note which follow this schema
const noteModel = mongoose.model('note', noteSchema);

module.exports = noteModel;