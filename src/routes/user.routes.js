const express = require('express');
// using router to create routes for apis
const router = express.Router();

// this contains the actual logic of the apis
const userController = require('../controllers/user.controllers');

// creating an api to register a new user in database
router.post('/register', userController.registerUser);

module.exports = router;