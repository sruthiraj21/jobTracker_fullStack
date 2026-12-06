import User from "../models/user.js";
import ApiError from "../Error/ApiError.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            throw new ApiError(400, "Invalid input");
        }

        if (!name.trim() || !email.trim() || !password) {
            throw new ApiError(400, "All fields are required");
        }

        if (password.length < 8) {
            throw new ApiError(400, "Password must contain at least 8 characters");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            throw new ApiError(400, "Invalid email format");
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            throw new ApiError(409, "Email already registered");
        }

        const user = await User.create({
            name,
            email,
            password
        });

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        if (error.code === 11000) {
            return next(new ApiError(409, "Email already registered"));
        }

        next(error);
    }
};

export const login = async (req, res, next) => {

    try {

        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            throw new ApiError(400, "Invalid input");
        }

        if (!email.trim() || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            throw new ApiError(401, "Invalid email or password");
        }

        console.log("User found:", !!user);
        console.log("Password retrieved:", !!user.password);
        console.log("Compare method:", typeof user.comparePassword);

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            throw new ApiError(401, "Invalid email or password");
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

export const getMe = async (req, res, next) => {

    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            throw new ApiError(401, "Not authorised");
        }

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};