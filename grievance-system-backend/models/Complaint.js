const db = require('../config/database');

class Complaint {
    // Submit new complaint
    static async create(complaintData) {
        const { email, subject, category, description, status = 'Pending' } = complaintData;
        
        try {
            const [result] = await db.execute(
                'INSERT INTO complaints (email, subject, category, description, status) VALUES (?, ?, ?, ?, ?)',
                [email, subject, category, description, status]
            );
            
            return result.affectedRows > 0 ? result.insertId : null;
        } catch (error) {
            console.error('Error creating complaint:', error);
            throw error;
        }
    }

    // Get all complaints (admin)
    static async getAll() {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM complaints ORDER BY id DESC'
            );
            
            return rows;
        } catch (error) {
            console.error('Error getting all complaints:', error);
            throw error;
        }
    }

    // Get complaints by email (user)
    static async getByEmail(email) {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM complaints WHERE email = ? ORDER BY id DESC',
                [email]
            );
            
            return rows;
        } catch (error) {
            console.error('Error getting complaints by email:', error);
            throw error;
        }
    }

    // Get complaint by ID
    static async getById(id) {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM complaints WHERE id = ?',
                [id]
            );
            
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            console.error('Error getting complaint by ID:', error);
            throw error;
        }
    }

    // Update complaint status
    static async updateStatus(id, status) {
        try {
            const [result] = await db.execute(
                'UPDATE complaints SET status = ? WHERE id = ?',
                [status, id]
            );
            
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error updating complaint status:', error);
            throw error;
        }
    }

    // Delete complaint
    static async delete(id) {
        try {
            const [result] = await db.execute(
                'DELETE FROM complaints WHERE id = ?',
                [id]
            );
            
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error deleting complaint:', error);
            throw error;
        }
    }

    // Get complaint statistics
    static async getStats() {
        try {
            const [rows] = await db.execute(`
                SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
                    SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) as inProgress,
                    SUM(CASE WHEN status = 'Resolved' THEN 1 ELSE 0 END) as resolved,
                    SUM(CASE WHEN status = 'Rejected' THEN 1 ELSE 0 END) as rejected
                FROM complaints
            `);
            
            return rows[0];
        } catch (error) {
            console.error('Error getting complaint stats:', error);
            throw error;
        }
    }
}

module.exports = Complaint;
