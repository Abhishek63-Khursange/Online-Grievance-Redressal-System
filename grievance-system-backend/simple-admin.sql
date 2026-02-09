-- Delete existing admin
DELETE FROM users WHERE email = 'admin@example.com';

-- Insert admin with simple password (temporarily)
INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@example.com', 'admin123', '1234567890', 'admin');

-- Check admin user
SELECT * FROM users WHERE email = 'admin@example.com';
