const noteModel = require('../models/note.models');

async function createNote(req, res) {
    try {
        const {title, content} = req.body;

        if(!title || title.trim() === "") {
            return res.status(400).json({message: "Please enter a valid title"});
        }

        const newNote = await noteModel.create({
            title : title.trim(),
            content
        });

        return res.status(201).json({
            message: "Note created successfully",
            // title: title,
            // content: content
            note: newNote
        });

    } catch(error) {
        console.error("Error: ", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
    
}

module.exports = {createNote};