const router = require("express").Router();
const User = require("../models/user")
const jwt = require("jsonwebtoken")
const { authenticateToken } = require("./userAuth");

router.post("/add-book",authenticateToken , async(req,res)=>{
        try {

        } catch (error) {
             res.status(500).json({ message: "Internal server error" });
        }
})

module.exports = router;