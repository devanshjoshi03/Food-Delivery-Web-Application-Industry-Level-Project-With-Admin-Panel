import jwt from "jsonwebtoken"

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        console.log('No token provided in headers');
        return res.status(401).json({ success: false, message: "Not Authorized. Please login again." });
    }

    const token = authHeader.split(' ')[1];
    
    try {
        console.log('Verifying token:', token);
        const token_decode = jwt.verify(token, process.env.JWT_SECRET || "defaultSecret", {
            algorithms: ['HS256'],
            issuer: 'zomato-clone',
            audience: 'zomato-clone-users'
        });
        console.log('Token decoded:', token_decode);
        req.body.userId = token_decode.id;
        console.log('User ID set in request:', req.body.userId);
        next();
    } catch (error) {
        console.error("Auth middleware error:", error);
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ success: false, message: "Token expired. Please login again." });
        }
        res.status(401).json({ success: false, message: "Invalid token. Please login again." });
    }
}

export default authMiddleware;
