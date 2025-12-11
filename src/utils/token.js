const jwt = require('jsonwebtoken');


const generateAccessToken = (payload) => {
return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || '15m' });
};


const generateRefreshToken = (payload) => {
return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '7d' });
};


const verifyAccessToken = (token) => {
try {
return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
} catch (err) {
return null;
}
};


const verifyRefreshToken = (token) => {
try {
return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
} catch (err) {
return null;
}
};


module.exports = { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken };