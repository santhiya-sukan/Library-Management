import React from 'react';
import { Card, Button, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import { ArrowLeftOutlined } from '@ant-design/icons'; // Import ArrowLeftOutlined icon
import '../styles/dashboard.css'; // Assuming this CSS file exists

export default function AdminDashboard() {
  const navigate = useNavigate();
  const buttonStyle = {
    backgroundColor: 'rgba(24, 201, 208, 0.95)',
    borderColor: '#20c997',
    fontSize: '20px', // Increase font size
    height: '50px'    // Optional: taller buttons
  };

  return (
    <div className="home-container">
      <div className="overlay-header">
        {/* Back Button on the left side of the header */}
        <div style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)' }}>
          <Button
            type="primary"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/login-admin')} // Navigate directly to Admin Login page
            style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
          >
            Back
          </Button>
        </div>

        {/* Centered Main Title */}
        <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>

        {/* Logout Button on the right side of the header */}
        <div style={{ position: 'absolute', right: '20px', top: '-5%', transform: 'translateY(-50%)' }}>
          <LogoutButton /> {/* Logout Button */}
        </div>
      </div>

      <Card
        className="home-card"
        title={
          <Typography.Title level={3} style={{ fontSize: '28px' }}>
            Admin Dashboard
          </Typography.Title>
        }
        style={{ maxWidth: 600, margin: 'auto' }}
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/register-user')}>
            Register User
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/register-faculty')}>
            Register Faculty
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/registered-users')}>
            Registered User Details
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/registered-faculty')}>
            Registered Faculty Details
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/manage-books')}>
            Manage Books
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/search-books')}>
            Search Books
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/issue-book')}>
            Issue Books
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/issued-books')}>
            Issue Books Info
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/return-book')}>
            Return Books
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/returned-books')}>
            Returned Books Info
          </Button>
        </Space>
      </Card>
    </div>
  );
}
