module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Authorization header missing"
        });
    }

    const base64Credentials = authHeader.split(" ")[1];

    if (!base64Credentials) {
        return res.status(401).json({
            message: "Invalid Authorization header"
        });
    }

    const credentials = Buffer.from(base64Credentials, "base64").toString("utf8");

    const [username, password] = credentials.split(":");

    if (
        username !== process.env.API_USERNAME ||
        password !== process.env.API_PASSWORD
    ) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    next();
};