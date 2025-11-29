const { ApiError } = require("../utils");

const handleGlobalError = (err, req, res, next) => {
    console.error(err);
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({ error: err });
    }

    return res.status(500).json({ error: err });
}

module.exports = { handleGlobalError };
