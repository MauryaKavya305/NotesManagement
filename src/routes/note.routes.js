const express = require('express');
const router = express.Router();

const noteController = require('../controllers/note.controllers');

router.post('/create-note', noteController.createNote);

router.patch('/edit-note/:noteId', noteController.editNote);

router.get('/:noteId', noteController.getNote);

router.get('/all-notes', noteController.getAllNotes);

router.delete('/noteId', noteController.deleteNote);

module.exports = router;