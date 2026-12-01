import jwt from 'jsonwebtoken';

export const generateToken = ({ payload, expiry }) => {
    try {
        return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: expiry });
    }
    catch (error) {
        console.log(error);
    }
}

export const verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        console.log(error);
    }
}