const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SIGNUP
exports.signup = async (req, res) => {
    try {
        const { username, email, phone, password } = req.body; 

        // ✅ check empty fields
        if (!username || !email || !phone || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // check email
        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // check username
        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(400).json({ message: "Username already taken" });
        }

        // check phone
        const phoneExists = await User.findOne({ phone });
        if (phoneExists) {
            return res.status(400).json({ message: "Phone number already used" });
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // create user
        const user = new User({
            username,
            email,
            phone,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({ message: "Signup successful" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// LOGIN
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // ✅ check empty fields
        if (!username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: "Username not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token,
            username: user.username
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};