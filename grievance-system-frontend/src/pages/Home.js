import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-section">
        <Container>
          <h1 className="display-4 fw-bold mb-4">
            Online Grievance Redressal System
          </h1>
          <p className="lead mb-4">
            A transparent and efficient platform for submitting and tracking grievances
          </p>
          {isAuthenticated ? (
            <div>
              <Button as={Link} to="/dashboard" variant="light" size="lg" className="me-3">
                <i className="bi bi-speedometer2 me-2"></i> Go to Dashboard
              </Button>
              <Button as={Link} to="/submit-complaint" variant="outline-light" size="lg">
                <i className="bi bi-plus-circle me-2"></i> Submit Complaint
              </Button>
            </div>
          ) : (
            <div>
              <Button as={Link} to="/register" variant="light" size="lg" className="me-3">
                <i className="bi bi-person-plus me-2"></i> Register Now
              </Button>
              <Button as={Link} to="/login" variant="outline-light" size="lg">
                <i className="bi bi-box-arrow-in-right me-2"></i> Login
              </Button>
            </div>
          )}
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <h2 className="text-center mb-5">Features</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-pencil-square display-4 text-primary"></i>
              </div>
              <Card.Body>
                <Card.Title>Easy Complaint Submission</Card.Title>
                <Card.Text>
                  Submit your grievances quickly and easily through our user-friendly interface
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-eye display-4 text-success"></i>
              </div>
              <Card.Body>
                <Card.Title>Real-time Tracking</Card.Title>
                <Card.Text>
                  Track the status of your complaints in real-time and get updates
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-shield-check display-4 text-warning"></i>
              </div>
              <Card.Body>
                <Card.Title>Admin Dashboard</Card.Title>
                <Card.Text>
                  Comprehensive admin panel for managing and resolving complaints efficiently
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-file-earmark-pdf display-4 text-danger"></i>
              </div>
              <Card.Body>
                <Card.Title>PDF Reports</Card.Title>
                <Card.Text>
                  Generate and download PDF reports of all complaints
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-graph-up display-4 text-info"></i>
              </div>
              <Card.Body>
                <Card.Title>Analytics</Card.Title>
                <Card.Text>
                  View detailed statistics and analytics of grievance patterns
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center p-4">
              <div className="mb-3">
                <i className="bi bi-lock display-4 text-secondary"></i>
              </div>
              <Card.Body>
                <Card.Title>Secure</Card.Title>
                <Card.Text>
                  Your data is secure with advanced authentication and authorization
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
