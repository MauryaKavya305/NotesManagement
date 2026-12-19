// logic will be written by following the user model
const userModel = require('../models/user.models');


async function registerUser(req, res) {
  try {
    const {username, email, password} = req.body;

    // username should be given and non empty and non-spacable
    if(username.trim() === "" || !username) {
        return res.status(400).json({message: "Please enter a valid username"});
    }

    // email should be given and non-empty
    if(email.trim() === "" || !email) {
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

    // if not exist, then create a new user and store in database
    const newUser = await userModel.create({
        username: username,
        email: email,
        password: password
    })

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

module.exports = {registerUser}