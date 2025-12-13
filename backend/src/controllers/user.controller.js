import { request } from "http";
import { User } from "../models/user.model.js";

const registerUser = async (req,res) => {
    try {
        const {username,email,password} = req.body;

        if(!username || !email || !password) return res.status(400).json({message: "All fields are important!"})

        const exsiting = await User.findOne({email: email.toLowerCase()})
        if(exsiting) return res.status(400).json({message: "user already exsits!"})

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        })

        res.status(201).json({
            message: "User registered",
            user: {id: user._id, email: user.email, username: user.username}
        })
    } catch (error) {
        res.status(500).json({message: "Internal server error",error: error.message})
    }
}

const loginUser = async (req,res) => {
    try {
        const { email,password } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user) return res.status(400).json({
            message: "User not found"
        });

        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({
            message: "Invaild credentials"
        });

        res.status(200).json({
            message: "User Logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });


    } catch (error) {
        res.status(500).json({
            message: "Interbal Server Error"
        });
    }
}

const logoutUser = async (req,res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({
            email
        });

        if(!user) return res.status(404).json({
            message: "User not found"
        });

        res.status(200).json({
            message: "Logout successful"
        });

    }catch (error) {
        res.status(500).json({
            message: "Interbal Server Error", error
        });
    }
}

export {
    registerUser,
    loginUser,
    logoutUser
}