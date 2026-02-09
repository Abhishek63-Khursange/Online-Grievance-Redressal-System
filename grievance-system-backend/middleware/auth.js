const jwt = require('jsonwebtoken');
require('dotenv').config();

// Middleware to authenticate JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ message: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Middleware to check if user is admin
const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }
    next();
};

// Middleware to check if user is admin or the owner
const requireAdminOrOwner = (req, res, next) => {
    const userEmail = req.user.email;
    const requestedEmail = req.params.email || req.body.email;
    
    if (req.user.role !== 'admin' && userEmail !== requestedEmail) {
        return res.status(403).json({ message: 'Access denied' });
    }
    next();
};

module.exports = {
    authenticateToken,
    requireAdmin,
    requireAdminOrOwner
};
