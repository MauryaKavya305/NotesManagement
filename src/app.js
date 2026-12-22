// acquire express for initiating server
const express = require('express');
// acquire cookie-parser to read token string data inside cookie for authentication
const CookieParser = require('cookie-parser');

// creating an instance of a server
const app = express();
// to read the data in json format
app.use(express.json());
// to read token data
app.use(CookieParser());

// using routes
const userRoutes = require('./routes/user.routes');
app.use('/api/user', userRoutes);

const noteRoutes = require('./routes/note.routes');
app.use('/api/note', noteRoutes);

module.exports = app;