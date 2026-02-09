const express = require('express');
const { body, validationResult } = require('express-validator');
const Complaint = require('../models/Complaint');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const PDFDocument = require('pdfkit');

const router = express.Router();

// Submit new complaint
router.post('/', authenticateToken, [
    body('subject').notEmpty().withMessage('Subject is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('description').notEmpty().withMessage('Description is required')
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

        const { subject, category, description } = req.body;
        const email = req.user.email;

        // Create complaint
        const complaintId = await Complaint.create({
            email,
            subject,
            category,
            description
        });

        if (complaintId) {
            res.status(201).json({
                message: 'Complaint submitted successfully',
                success: true,
                complaintId
            });
        } else {
            res.status(500).json({
                message: 'Failed to submit complaint',
                success: false
            });
        }
    } catch (error) {
        console.error('Complaint submission error:', error);
        res.status(500).json({
            message: 'Server error during complaint submission',
            success: false
        });
    }
});

// Get all complaints (admin only)
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const complaints = await Complaint.getAll();
        
        res.json({
            message: 'Complaints retrieved successfully',
            success: true,
            complaints
        });
    } catch (error) {
        console.error('Error getting complaints:', error);
        res.status(500).json({
            message: 'Server error retrieving complaints',
            success: false
        });
    }
});

// Get user's complaints
router.get('/my', authenticateToken, async (req, res) => {
    try {
        const email = req.user.email;
        const complaints = await Complaint.getByEmail(email);
        
        res.json({
            message: 'User complaints retrieved successfully',
            success: true,
            complaints
        });
    } catch (error) {
        console.error('Error getting user complaints:', error);
        res.status(500).json({
            message: 'Server error retrieving user complaints',
            success: false
        });
    }
});

// Get complaint by ID
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const complaintId = req.params.id;
        const complaint = await Complaint.getById(complaintId);
        
        if (!complaint) {
            return res.status(404).json({
                message: 'Complaint not found',
                success: false
            });
        }

        // Check if user is admin or complaint owner
        if (req.user.role !== 'admin' && req.user.email !== complaint.email) {
            return res.status(403).json({
                message: 'Access denied',
                success: false
            });
        }

        res.json({
            message: 'Complaint retrieved successfully',
            success: true,
            complaint
        });
    } catch (error) {
        console.error('Error getting complaint:', error);
        res.status(500).json({
            message: 'Server error retrieving complaint',
            success: false
        });
    }
});

// Update complaint status (admin only)
router.put('/:id/status', authenticateToken, requireAdmin, [
    body('status').isIn(['Pending', 'In Progress', 'Resolved', 'Rejected']).withMessage('Invalid status')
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

        const complaintId = req.params.id;
        const { status } = req.body;

        const success = await Complaint.updateStatus(complaintId, status);

        if (success) {
            res.json({
                message: 'Complaint status updated successfully',
                success: true
            });
        } else {
            res.status(404).json({
                message: 'Complaint not found',
                success: false
            });
        }
    } catch (error) {
        console.error('Error updating complaint status:', error);
        res.status(500).json({
            message: 'Server error updating complaint status',
            success: false
        });
    }
});

// Delete complaint (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const complaintId = req.params.id;
        const success = await Complaint.delete(complaintId);

        if (success) {
            res.json({
                message: 'Complaint deleted successfully',
                success: true
            });
        } else {
            res.status(404).json({
                message: 'Complaint not found',
                success: false
            });
        }
    } catch (error) {
        console.error('Error deleting complaint:', error);
        res.status(500).json({
            message: 'Server error deleting complaint',
            success: false
        });
    }
});

// Get complaint statistics (admin only)
router.get('/stats/summary', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const stats = await Complaint.getStats();
        
        res.json({
            message: 'Complaint statistics retrieved successfully',
            success: true,
            stats
        });
    } catch (error) {
        console.error('Error getting complaint stats:', error);
        res.status(500).json({
            message: 'Server error retrieving complaint statistics',
            success: false
        });
    }
});

// Export complaints to PDF (admin only)
router.get('/export/pdf', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const complaints = await Complaint.getAll();
        
        // Create PDF document
        const doc = new PDFDocument();
        
        // Set response headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="complaints.pdf"');
        
        // Pipe PDF to response
        doc.pipe(res);
        
        // Add content to PDF
        doc.fontSize(20).text('Complaints Report', { align: 'center' });
        doc.moveDown();
        
        complaints.forEach((complaint, index) => {
            doc.fontSize(12).text(`${index + 1}. ID: ${complaint.id}`);
            doc.text(`   Email: ${complaint.email}`);
            doc.text(`   Subject: ${complaint.subject}`);
            doc.text(`   Category: ${complaint.category}`);
            doc.text(`   Description: ${complaint.description}`);
            doc.text(`   Status: ${complaint.status}`);
            doc.moveDown();
        });
        
        // Finalize PDF
        doc.end();
    } catch (error) {
        console.error('Error exporting PDF:', error);
        res.status(500).json({
            message: 'Server error exporting PDF',
            success: false
        });
    }
});

module.exports = router;
