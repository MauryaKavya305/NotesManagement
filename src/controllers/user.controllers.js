// logic will be written by following the user model
const userModel = require('../models/user.models');
// used to encrypt the password for security purposes
const bcrypt = require('bcryptjs');
// tokens for authentication purposes
const jwt = require('jsonwebtoken');


async function registerUser(req, res) {
  try {
    const {username, email, password} = req.body;

    // username should be given and non empty and non-spacable
    if (!username || username.trim() === "") {
        return res.status(400).json({message: "Please enter a valid username"});
    }

    // email should be given and non-empty
    if(!email || email.trim() === "") {
        return res.status(400).json({message: "Please enter a valid email"});
    }

    // regex is used to verify the format of data. here i am validating email.
    // written inside //
    // ^ denotes start of expression, [^\s@] denotes anything can come except space and @sign.
    // . is an operator in regex, so we write \. to validate .com
    // then it is verified by using test() method, that give true or false
    const regexMail = /^[^\s@]+@[^\s@]+\.com/;
    if(!regexMail.test(email)) {
       return res.status(400).json({message: "Please enter a valid email"});
    }

    // check if the user already exist with given username and email
    const isUserExist = await userModel.findOne({
        $or: [{username}, {email}]
    });

    if(isUserExist) {
        return res.status(401).json({message: "User already exists"});
    }

    // password should be given and non-empty
    if (!password || password.trim() === "") {
        return res.status(400).json({message: "Please enter a valid password"});
    }

    // hashing the password
    const hash = await bcrypt.hash(password, 10);

    // if not exist, then create a new user and store in database
    const newUser = await userModel.create({
        username: username,
        email: email,
        password: hash
    })

    const token = jwt.sign({
        id: newUser._id
    }, process.env.JWT_SECRET_KEY);

    const cookie = res.cookie('token', token);

    res.status(201).json({
        message: "User created successfully",
        username: newUser.username,
        email: newUser.email
    })

} catch(error) {
    console.log(error);
    return res.status(500).json({message: "Internal Server Error"});
  }
}

async function loginUser(req, res) {
  try {
    const {username, email, password} = req.body;

    // check the user existence by these credentials
    const user = await userModel.findOne({
        $or: [{username}, {email}]
    });

    if(!user) {
        return res.status(401).json({message: "Invalid credentials"});
    }

    // compare your typed password with the encrypted saved password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(401).json({message: "Invalid credentials"})
    }

    const token = jwt.sign({
        id: user._id
    }, process.env.JWT_SECRET_KEY);

    const cookie = res.cookie('token', token);

    res.status(200).json({
        message: "User logged in successfully",
        username: user.username,
        email: user.email
    })
 } catch(error) {
    console.error("Error: ", error);
    return res.status(500).json({message: "Internal Server Error"});
 }
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({message: "User logged out successfully"});
}

module.exports = {registerUser, loginUser, logoutUser}