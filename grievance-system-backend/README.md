# Online Grievance Redressal System - Backend

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Database
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Database Setup**
```sql
CREATE DATABASE grievance_portal;
```

3. **Environment Configuration**
Create a `.env` file with the following:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=grievance_portal

# JWT Configuration
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
```

4. **Create Tables**
```sql
-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Complaints Table
CREATE TABLE complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('Pending', 'In Progress', 'Resolved', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (email) REFERENCES users(email)
);

-- Insert Admin User (password: admin123)
INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin', 'admin@example.com', '$2a$10$rOzJqQjQjQjQjQjQjQjQjOzJqQjQjQjQjQjQjQjQjQjQjQjQjQjQjQjQ', '1234567890', 'admin');
```

### Running the Application

1. **Development Mode**
```bash
npm run dev
```

2. **Production Mode**
```bash
npm start
```

The server will run on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - Logout user

### Complaints
- `POST /api/complaints` - Submit new complaint
- `GET /api/complaints` - Get all complaints (admin only)
- `GET /api/complaints/my` - Get user's complaints
- `GET /api/complaints/:id` - Get complaint by ID
- `PUT /api/complaints/:id/status` - Update complaint status (admin only)
- `DELETE /api/complaints/:id` - Delete complaint (admin only)
- `GET /api/complaints/stats/summary` - Get complaint statistics (admin only)
- `GET /api/complaints/export/pdf` - Export complaints to PDF (admin only)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `DELETE /api/users/:id` - Delete user

## 🔧 Technologies Used

- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **PDFKit** - PDF Generation
- **express-validator** - Input Validation

## 📝 Project Structure

```
backend/
├── config/
│   └── database.js       # Database configuration
├── middleware/
│   └── auth.js           # Authentication middleware
├── models/
│   ├── User.js           # User model
│   └── Complaint.js      # Complaint model
├── routes/
│   ├── auth.js           # Authentication routes
│   ├── complaints.js     # Complaint routes
│   └── users.js          # User routes
├── .env                  # Environment variables
├── package.json          # Dependencies
└── server.js             # Main server file
```
