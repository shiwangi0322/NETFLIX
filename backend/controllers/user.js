
import { User } from "../models/userModel.js";
import bcrpytjs from "bcryptjs";
import jwt from "jsonwebtoken";

//Login part
export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(401).json({
                message: "Invalid data",
            });
        };

        //Email and password protection
        const user = await User.findOne({ email });

        console.log("LOGIN EMAIL:", email);
        console.log("USER FOUND:", user ? "YES" : "NO");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        console.log("STORED PASSWORD HASH:", user.password);

        const isMatch = await bcrpytjs.compare(password, user.password);

        console.log("PASSWORD MATCH:", isMatch);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
                success: false
            });
        }

        //token part
        const tokenData = {
            id: user._id
        }

        const token = await jwt.sign(
            tokenData,
            "sjasnsdjdkfnjdfhejdwidn",
            { expiresIn: "3d" }
        );

    return res.status(200).cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax"
}).json({
    message: `Welcome back ${user.fullName}`,
    success: true,
    token,
    user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email
    }
});
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

//ends of login

//logout
export const Logout = async (req, res) => {
    return res.status(200).cookie("token", "", {
        expires: new Date(Date.now()),
        httpOnly: true
    }).json({
        message: "User logged out successfully.",
        success: true,
    });
}

//Register part
export const Register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "Invalid data",
                success: false
            });
        }

        const user = await User.findOne({ email });

        if (user) {
            return res.status(401).json({
                message: "This email is already used",
                success: false
            });
        }

        //Password hashed protection
        const hashedPassword = await bcrpytjs.hash(password, 10);
        console.log("NEW PASSWORD HASH:", hashedPassword);

        await User.create({
            fullName,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};
