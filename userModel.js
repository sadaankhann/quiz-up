const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/quizup');

const userProfile = mongoose.Schema({
    email : String,
    username : String,
    password : String,
    profilePicture : String
})

module.exports = mongoose.model("User", userProfile);