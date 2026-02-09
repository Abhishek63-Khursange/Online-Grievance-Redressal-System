import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, Button, Dropdown } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <BootstrapNavbar expand="lg" className="mb-4">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="fw-bold">
          <i className="bi bi-clipboard-check me-2"></i>
          Grievance System
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/dashboard">
                  <i className="bi bi-speedometer2 me-1"></i> Dashboard
                </Nav.Link>
                
                {isAdmin && (
                  <>
                    <Nav.Link as={Link} to="/admin">
                      <i className="bi bi-shield-check me-1"></i> Admin Panel
                    </Nav.Link>
                    <Nav.Link as={Link} to="/secret-admin-register">
                      <i className="bi bi-person-plus me-1"></i> Register Admin
                    </Nav.Link>
                  </>
                )}
                
                {!isAdmin && (
                  <>
                    <Nav.Link as={Link} to="/submit-complaint">
                      <i className="bi bi-plus-circle me-1"></i> Submit Complaint
                    </Nav.Link>
                    
                    <Nav.Link as={Link} to="/my-complaints">
                      <i className="bi bi-list-check me-1"></i> My Complaints
                    </Nav.Link>
                  </>
                )}
                
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-primary" id="user-dropdown">
                    <i className="bi bi-person-circle me-1"></i>
                    {user?.name}
                  </Dropdown.Toggle>
                  
                  <Dropdown.Menu>
                    <Dropdown.Item disabled>
                      <small className="text-muted">{user?.email}</small>
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i> Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  <i className="bi bi-box-arrow-in-right me-1"></i> Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  <i className="bi bi-person-plus me-1"></i> Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
