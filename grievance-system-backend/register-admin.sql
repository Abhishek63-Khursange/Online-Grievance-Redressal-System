-- Method 1: Simple password (testing ke liye)
INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@example.com', 'admin123', '1234567890', 'admin');

-- Method 2: Agar pehle se admin hai to update karo
UPDATE users SET 
    name = 'Admin',
    email = 'admin@example.com', 
    password = 'admin123',
    phone = '1234567890',
    role = 'admin'
WHERE email = 'admin@example.com' OR role = 'admin';

-- Check admin user
SELECT * FROM users WHERE role = 'admin';
