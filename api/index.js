const express = require('express');
const app = express();
const path = require('path');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, "../views"));

const bcrypt = require('bcrypt');

const Model = require('../userModel');

function getUser(req, res, next) {
    try {
        if (req.cookies.token) {
            userData = jwt.verify(req.cookies.token, "secret");
        } else {
            userData = null;
        }
    } catch (err) {
        userData = null;
    }
    next();
}

app.use(getUser);

app.get('/logout', function (req, res) {
    res.cookie("token", "");
    res.redirect('/');
});

app.get('/', function (req, res) {
    res.render('index', { userWantedObject: userData });
});

app.get('/about', function (req, res) {
    res.render('about', { userWantedObject: userData });
})

app.get('/contact', function (req, res) {
    res.render('contact', { userWantedObject: userData });
})

app.get('/profile', function (req, res) {
    res.render('profile', { userWantedObject: userData });
})

app.get('/signup', function (req, res) {
    res.render('signup', { userWantedObject: userData });
})

app.get('/login', function (req, res) {
    res.render('login', { userWantedObject: userData });
})

app.post('/signupform', async function (req, res) {

    let alreadyExist = await Model.findOne({ email: req.body.email });

    if (alreadyExist) {
        return res.json({
            success: false,
            message: "User Already Exist"
        })
    }

    const { password, confirmpassword } = req.body;

    if (password !== confirmpassword) {
        return res.json({
            success: false,
            message: "Password did not match!"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let user = await Model.create({

        username: req.body.username,
        email: req.body.email,
        password: hashedPassword,
        profilePicture: req.body.profilePicture
    })

    let token = jwt.sign(
        {
            id: user._id,
            email: user.email,
            username: user.username,
            profilePicture: user.profilePicture
        },
        "secret",
        { expiresIn: "1d" }
    );

    res.cookie("token", token, {
        httpOnly: true
    });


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


    bcrypt.compare(req.body.password, user.password, function (err, result) {
        if (result) {
            let token = jwt.sign(
                {
                    id: user._id,
                    email: user.email,
                    username: user.username,
                    profilePicture: user.profilePicture
                },
                "secret",
                { expiresIn: "1d" }
            );

            res.cookie("token", token, {
                httpOnly: true
            });
            res.json({
                success: true,
                message: "Logged in successfully"
            })
        } else {
            res.json({
                success: false,
                message: "Wrong Credentials"
            })
        }
    })
});

app.get('/users', async function (req, res) {
    let allUsers = await Model.find();
    res.send(allUsers);
})

app.get('/delete', async function (req, res) {
    await Model.deleteMany({});
    res.send("Done");
})

module.exports = app;