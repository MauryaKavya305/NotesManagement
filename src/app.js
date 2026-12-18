const express = require('express');
const CookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(CookieParser());

module.exports = app;