const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Register new user
    static async register(userData) {
        const { name, email, password, phone, role } = userData;
        
        console.log('User.register called with:', { name, email, phone, role });
        
        try {
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);
            
            const [result] = await db.execute(
                'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
                [name, email, hashedPassword, phone, role]
            );
            
            console.log('Insert result:', result);
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error registering user:', error);
            throw error;
        }
    }

    // Login user
    static async login(email, password) {
        try {
            const [rows] = await db.execute(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );
            
            if (rows.length === 0) {
                return null;
            }
            
            const user = rows[0];
            
            // Compare password
            const isMatch = await bcrypt.compare(password, user.password);
            
            if (!isMatch) {
                return null;
            }
            
            // Remove password from user object
            delete user.password;
            
            return user;
        } catch (error) {
            console.error('Error logging in user:', error);
            throw error;
        }
    }

    // Get user by ID
    static async getById(id) {
        try {
            const [rows] = await db.execute(
                'SELECT id, name, email, phone, role FROM users WHERE id = ?',
                [id]
            );
            
            return rows.length > 0 ? rows[0] : null;
        } catch (error) {
            console.error('Error getting user by ID:', error);
            throw error;
        }
    }

    // Get all users (admin only)
    static async getAll() {
        try {
            const [rows] = await db.execute(
                'SELECT id, name, email, phone, role FROM users ORDER BY id DESC'
            );
            
            return rows;
        } catch (error) {
            console.error('Error getting all users:', error);
            throw error;
        }
    }

    // Delete user
    static async delete(id) {
        try {
            const [result] = await db.execute(
                'DELETE FROM users WHERE id = ?',
                [id]
            );
            
            return result.affectedRows > 0;
        } catch (error) {
            console.error('Error deleting user:', error);
            throw error;
        }
    }
}

module.exports = User;
