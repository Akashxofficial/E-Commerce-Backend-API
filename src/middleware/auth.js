const { verifyAccessToken } = require('../utils/token');
const User = require('../models/User');


exports.protect = async (req, res, next) => {
const authHeader = req.headers.authorization;
if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authorized' });
const token = authHeader.split(' ')[1];
const payload = verifyAccessToken(token);
if (!payload) return res.status(401).json({ message: 'Invalid or expired token' });
req.user = await User.findById(payload.id).select('-password');
if (!req.user) return res.status(401).json({ message: 'User not found' });
next();
};


exports.authorize = (...roles) => {
return (req, res, next) => {
if (!req.user) return res.status(401).json({ message: 'Not authorized' });
if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
next();
};
};