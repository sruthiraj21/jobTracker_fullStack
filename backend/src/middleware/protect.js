import jwt from "jsonwebtoken";
import User from "../models/user.js";
import ApiError from "../Error/ApiError.js";

const protect = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new ApiError(401, "Not authorised");
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            throw new ApiError(401, "Not authorised");
        }

        req.user = {
            id: user._id.toString(),
            role: user.role
        };

        next();

    } catch (error) {

        if (error instanceof ApiError) {
            return next(error);
        }

        next(new ApiError(401, "Not authorised"));
    }
};

export default protect;