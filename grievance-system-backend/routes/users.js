const express = require('express');
const User = require('../models/User');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const users = await User.getAll();
        
        res.json({
            message: 'Users retrieved successfully',
            success: true,
            users
        });
    } catch (error) {
        console.error('Error getting users:', error);
        res.status(500).json({
            message: 'Server error retrieving users',
            success: false
        });
    }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const userId = req.params.id;
        const success = await User.delete(userId);

        if (success) {
            res.json({
                message: 'User deleted successfully',
                success: true
            });
        } else {
            res.status(404).json({
                message: 'User not found',
                success: false
            });
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            message: 'Server error deleting user',
            success: false
        });
    }
});

module.exports = router;
