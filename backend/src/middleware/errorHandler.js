const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    let errors = err.errors || {};

    if (err.name === "CastError") {

        statusCode = 400;
        message = "Invalid ID format";

    }

    if (err.name === "ValidationError") {

        statusCode = 400;
        message = "Validation failed";

        errors = {};

        Object.keys(err.errors).forEach((field) => {
            errors[field] = err.errors[field].message;
        });

    }

    if (err.code === 11000) {

        statusCode = 400;
        message = "Duplicate value";

        const field = Object.keys(err.keyValue || {})[0];

        errors[field || "email"] = "This value already exists";

    }

    const response = {
        success: false,
        message,
        errors
    };

    if (process.env.NODE_ENV === "development") {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
};

export default errorHandler;