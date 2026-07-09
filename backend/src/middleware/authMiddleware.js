const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({ message: "No token, access denied" });
        }

        // remove "Bearer "
        const verifiedToken = token.split(" ")[1];

        const decoded = jwt.verify(
            verifiedToken,
            process.env.JWT_SECRET
        );

        req.user = decoded;
        next();

    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
};

module.exports = authMiddleware;