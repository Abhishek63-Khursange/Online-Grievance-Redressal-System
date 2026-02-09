const bcrypt = require('bcryptjs');

async function generateAdminHash() {
    const password = 'admin123';
    const hashedPassword = await bcrypt.hash(password, 10);
    
    console.log('Plain Password:', password);
    console.log('Hashed Password:', hashedPassword);
    
    // SQL query
    console.log('\nSQL Query to update admin:');
    console.log(`UPDATE users SET password = '${hashedPassword}' WHERE email = 'admin@example.com';`);
    
    // Or insert new admin
    console.log('\nSQL Query to insert new admin:');
    console.log(`INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@example.com', '${hashedPassword}', '1234567890', 'admin');`);
}

generateAdminHash().catch(console.error);
