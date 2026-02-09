const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Register new user
router.post('/register', [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('role').optional().isIn(['user', 'admin']).withMessage('Invalid role'),
    body('secretKey').optional()
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                message: 'Validation failed', 
                errors: errors.array() 
            });
        }

        const { name, email, password, phone, role } = req.body;

        // Only allow role 'admin' if secret key is provided
        let userRole = 'user';
        if (role === 'admin' && req.body.secretKey === 'ADMIN123SECRET') {
            userRole = 'admin';
            console.log('Admin registration attempted with secret key:', req.body.secretKey);
        } else {
            console.log('Registration data:', { name, email, phone, role, secretKey: req.body.secretKey });
        }

        // Register user
        const success = await User.register({ name, email, password, phone, role: userRole });

        if (success) {
            res.status(201).json({ 
                message: 'User registered successfully',
                success: true
            });
        } else {
            res.status(500).json({ 
                message: 'Failed to register user',
                success: false
            });
        }
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ 
            message: 'Server error during registration',
            success: false
        });
    }
});

// Login user
router.post('/login', [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
    try {
        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                message: 'Validation failed', 
                errors: errors.array() 
            });
        }

        const { email, password } = req.body;

        // Authenticate user
        const user = await User.login(email, password);

        if (user) {
            // Generate JWT token
            const token = jwt.sign(
                { 
                    id: user.id, 
                    email: user.email, 
                    role: user.role 
                },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRE || '7d' }
            );

            res.json({
                message: 'Login successful',
                success: true,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    phone: user.phone
                }
            });
        } else {
            res.status(401).json({ 
                message: 'Invalid email or password',
                success: false
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ 
            message: 'Server error during login',
            success: false
        });
    }
});

// Get user profile (protected route)
router.get('/profile', authenticateToken, async (req, res) => {
    try {
        const user = await User.getById(req.user.id);
        
        if (user) {
            res.json({
                message: 'Profile retrieved successfully',
                success: true,
                user
            });
        } else {
            res.status(404).json({ 
                message: 'User not found',
                success: false
            });
        }
    } catch (error) {
        console.error('Profile error:', error);
        res.status(500).json({ 
            message: 'Server error retrieving profile',
            success: false
        });
    }
});

// Logout (client-side token removal)
router.post('/logout', authenticateToken, (req, res) => {
    res.json({
        message: 'Logout successful',
        success: true
    });
});

module.exports = router;
