const { Mongoose } = require('mongoose');
const noteModel = require('../models/note.models');
const { options } = require('../app');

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

async function editNote(req, res) {
    try {
        // to edit the note, i will find that note id
        // req.params is object, so we will do {noteId}
        const {noteId} = req.params;

        // edit needs to be made in either title or content
        const {title, content} = req.body;

        // Create an object that contains only the fields to update
        const updateData = {};

        // if title needs to be changed, then it will be updated
        if (title !== undefined) {
            updateData.title = title.trim();
        }

        // if content needs to be changed, then it will be updated
        if (content !== undefined) {
            updateData.content = content;
        }

        // create the updated note
        const updatedNote = await noteModel.findByIdAndUpdate(
            noteId,
            updateData,
            {
                returnDocument: "after",          // Return the updated document
                runValidators: true // Apply schema validations
            }
        );

        // Note not found
        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        return res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch(error) {
        console.error("Error: ", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

async function getNote(req, res) {
    try {
        const {noteId} = req.params;
        const note = await noteModel.findById(noteId);
        return res.status(200).json({
            message: "Note fetched successfully",
            note: note
        });

    } catch(error) {
        console.error("Error: ", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

async function getAllNotes(req, res) {
    try {
        // Fetch all notes from the database
        const notes = await noteModel.find();
        return res.status(200).json({
            message: "Notes fetched successfully",
            notes: notes
        });

    } catch (error) {
        console.error("Error: ", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

async function deleteNote(req, res) {
    try {
        // Get the note ID from the URL
        const { noteId } = req.params;

        // Delete the note
        const deletedNote = await noteModel.findByIdAndDelete(noteId);

        // Check if the note existed
        if (!deletedNote) {
            return res.status(404).json({message: "Note not found"});
        }

        return res.status(200).json({
            message: "Note deleted successfully",
            note: deletedNote
        });
    } catch (error) {
        console.error("Error: ", error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

module.exports = {createNote, editNote, getNote, getAllNotes, deleteNote};