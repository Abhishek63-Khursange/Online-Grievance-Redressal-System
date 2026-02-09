# Online Grievance Redressal System - Frontend

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Start the Application**
```bash
npm start
```

The application will run on `http://localhost:3000`

## 📚 Features

### User Features
- **Registration & Login** - Secure authentication system
- **Submit Complaints** - Easy form to submit grievances
- **Track Complaints** - View status of submitted complaints
- **Dashboard** - Personalized dashboard with statistics

### Admin Features
- **Admin Dashboard** - Comprehensive admin panel
- **Manage Complaints** - View, update status, delete complaints
- **User Management** - View and manage users
- **Export Reports** - Download PDF reports
- **Statistics** - Real-time complaint statistics

## 🎨 UI Components

### Pages
- **Home** - Landing page with features overview
- **Login** - User authentication
- **Register** - New user registration
- **Dashboard** - User dashboard
- **Admin Dashboard** - Admin control panel
- **Submit Complaint** - Complaint submission form
- **My Complaints** - User's complaint history

### Components
- **Navbar** - Navigation with authentication state
- **AuthContext** - Authentication context provider
- **Cards** - Statistics and information display
- **Tables** - Data display with actions
- **Modals** - Status update forms

## 🔧 Technologies Used

- **React 18** - UI Library
- **React Router** - Client-side routing
- **React Bootstrap** - UI Components
- **Bootstrap 5** - CSS Framework
- **Axios** - HTTP Client
- **Context API** - State Management

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Styling

- **Bootstrap 5** for responsive grid and components
- **Bootstrap Icons** for icons
- **Custom CSS** for enhanced styling
- **Gradient backgrounds** for modern look
- **Hover effects** for better UX

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html         # HTML template
├── src/
│   ├── components/
│   │   └── Navbar.js      # Navigation component
│   ├── context/
│   │   └── AuthContext.js # Authentication context
│   ├── pages/
│   │   ├── Home.js        # Landing page
│   │   ├── Login.js       # Login page
│   │   ├── Register.js    # Registration page
│   │   ├── Dashboard.js   # User dashboard
│   │   ├── AdminDashboard.js # Admin dashboard
│   │   ├── SubmitComplaint.js # Complaint form
│   │   └── MyComplaints.js # User complaints
│   ├── App.js             # Main app component
│   ├── index.css          # Global styles
│   └── index.js           # Entry point
├── package.json           # Dependencies
└── README.md              # This file
```

## 🔗 API Integration

The frontend connects to the backend API at `http://localhost:5000` with the following endpoints:

### Authentication
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/auth/profile`

### Complaints
- `GET /api/complaints/my`
- `POST /api/complaints`
- `GET /api/complaints` (admin)
- `PUT /api/complaints/:id/status` (admin)
- `DELETE /api/complaints/:id` (admin)
- `GET /api/complaints/export/pdf` (admin)

### Users
- `GET /api/users` (admin)
- `DELETE /api/users/:id` (admin)

## 🚨 Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

## 🎯 Key Features

### Authentication
- JWT token-based authentication
- Protected routes
- Role-based access control
- Auto-logout on token expiration

### User Experience
- Loading states
- Error handling
- Success messages
- Responsive design
- Smooth transitions

### Admin Features
- Real-time statistics
- Bulk operations
- PDF export
- User management
- Complaint management
