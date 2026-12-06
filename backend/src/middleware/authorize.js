import ApiError from "../Error/ApiError.js";

const authorize = (role) => {

    return (req, res, next) => {

        if (req.user.role !== role) {
            return next(new ApiError(403, "Access denied"));
        }

        next();
    };

};

export default authorize;