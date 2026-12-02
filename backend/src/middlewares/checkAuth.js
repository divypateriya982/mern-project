import { verifyToken } from "../utils/helper.js";

const checkAuth = (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(401).json({
                message: "Login required"
            });
        }
        const decoded = verifyToken(token);
        if (!decoded?.userId) {
            return res.status(401).json({message: "Login required"});
        }
        req.userId = decoded.userId;
        next();
    } catch (error) {
        console.log("Login middleware error: ", error)
        res.status(500).json({ message: "Internal server error" });
    }
}

export default checkAuth