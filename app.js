const express = require('express');
const app = express();
const path = require('path');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

const Model = require('./userModel');

const session = require('express-session');
app.use(session({
    secret: 'quizup-secret-key',
    resave: false,
    saveUninitialized: false
}));


app.get('/', function (req, res) {
    res.render('index', { userWantedObject: req.session.user || null });
});

app.get('/profile', function(req,res){
    res.render('profile', { userWantedObject: req.session.user || null });
})

app.get('/signup', function (req, res) {
    res.render('signup');
})

app.get('/login', function (req, res) {
    res.render('login');
})

app.post('/signupform', async function (req, res) {

    let alreadyExist = await Model.findOne({ email: req.body.email });
    if (alreadyExist) {
        return res.json({
            success: false,
            message: "User Already Exist"
        })
    }

    await Model.create({
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        profilePicture: req.body.profilePicture
    })

    res.json({
        success: true,
        messgae: "Profile Created Successfully!"
    })

})

app.post('/loginform', async function (req, res) {
    let user = await Model.findOne({ email: req.body.email });

    if (!user) {
        return res.json({ success: false, message: "Account doesn't exist" });
    }

    if (user.password !== req.body.password) {
        return res.json({ success: false, message: "Wrong Credentials" });
    }

    req.session.user = user;
    res.json({ success: true });
});

app.get('/users', async function (req, res) {
    let allUsers = await Model.find();
    res.send(allUsers);
})

app.get('/delete', async function (req, res) {
    await Model.deleteMany({});
    res.send("Done");
})

app.listen(3000, () => {
    console.log('Server is started!');
})