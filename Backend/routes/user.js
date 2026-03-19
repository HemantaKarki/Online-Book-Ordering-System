const router = require("express").Router();
const User = require("../models/user")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const { authenticateToken } = require("./userAuth");

router.post("/sign-up", async (req, res) => {
    try {
        const { username, email, password, address } = req.body;
        console.log("Request body:", req.body);

        if (!username || username.length < 4) {
            return res.status(400).json({ message: "Username must be at least 4 characters long" });
        }

        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(409).json({ message: "Username already exists" });
        }

        const existingEmail = await User.findOne({ email });
        if (existingEmail) {
            return res.status(409).json({ message: "Email already exists" });
        }

        if (!password || password.length <= 6) {
            return res.status(400).json({ message: "Password must be more than 6 characters" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);


        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            address,
        });

        await newUser.save();
        return res.status(201).json({ message: "Sign up successful" });

    } catch (error) {
        console.error("Signup Error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});

router.post("/sign-in", async (req, res) => {
    try {
        const { username, password } = req.body;

        const existingUser = await User.findOne({ username });
        if (!existingUser) {
            res.status(400).json({ message: "Invalid credentials" });
        }
        await bcrypt.compare(password, existingUser.password, (err, data) => {
            if (data) {
                const authClaims = [
                    { name: existingUser.username },
                    { role: existingUser.role },
                ];
                const token = jwt.sign({ authClaims }, "bookstore123", { expiresIn: "30d", });
                res.status(200).json({ id: existingUser._id, role: existingUser.role, token: token, });
            }
            else {
                res.status(400).json({ message: "Invalid Credentials" })
            }
        });
    } catch (error) {
        console.error("Sign-in error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
});
router.get("/get-user-information", authenticateToken, async (req, res) => {
    router.post("/sign-in", async (req, res) => {
        try {
            const { id } = req.headers;
            const data = await User.findById(id).select(-password);
            return res.status(200).json(data);
        } catch (error) {
            console.error("Sign-in error:", error);
            return res.status(500).json({ message: "Internal server error" });
        }
    });

});

router.put("/update-address", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const { address } = req.body;
        await User.findByIdAndUpdate(id, { address: address });
        return res.status(200).json({ message: "Address updated successfully" });
    } catch { error } {
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;
