
export const asyncHandler = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (error) {
            return next(error);
        }
    };
};

export const globalErrorHandling = (error, req, res, next) => {
    return res.status(error.cause || 500).json({
        error: error.message || " server error",
        stack: error.stack
    });
};

export const successfullrespons = ({ res, message = "Done", status = 200, data = {} }) => {
    return res.status(status).json({ message, data });
};