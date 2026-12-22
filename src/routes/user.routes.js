const express = require('express');
// using router to create routes for apis
const router = express.Router();

// this contains the actual logic of the apis
const userController = require('../controllers/user.controllers');

// creating an api to register a new user in database
router.post('/register', userController.registerUser);

// creating an api to login the user 
router.post('/login', userController.loginUser);

// creating an api to logout the user
router.post('/logout', userController.logoutUser);

module.exports = router;