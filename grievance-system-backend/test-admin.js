const bcrypt = require('bcryptjs');

async function createAdmin() {
    try {
        // Hash password
        const password = 'admin123';
        const hashedPassword = await bcrypt.hash(password, 10);
        
        console.log('=== ADMIN USER DETAILS ===');
        console.log('Email: admin@example.com');
        console.log('Password: admin123');
        console.log('Hashed Password:', hashedPassword);
        console.log('');
        
        console.log('=== SQL QUERIES ===');
        console.log('-- Delete existing admin');
        console.log('DELETE FROM users WHERE email = "admin@example.com";');
        console.log('');
        console.log('-- Insert new admin');
        console.log(`INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@example.com', '${hashedPassword}', '1234567890', 'admin');`);
        console.log('');
        
        console.log('=== VERIFICATION ===');
        console.log('-- Check admin user');
        console.log('SELECT * FROM users WHERE email = "admin@example.com";');
        
    } catch (error) {
        console.error('Error:', error);
    }
}

createAdmin();
