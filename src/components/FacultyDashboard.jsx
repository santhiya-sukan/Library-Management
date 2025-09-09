// components/FacultyDashboard.jsx
import React from 'react';
import { Card, Button, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton component exists
import '../styles/dashboard.css'; // For general layout and card styling
import '../styles/register.css'; // For consistent header styling

export default function FacultyDashboard() {
  const navigate = useNavigate();

  const buttonStyle = {
    backgroundColor: '#00bcd4', // Consistent distinct color for these buttons
    borderColor: '#00bcd4',
    fontSize: '18px',
    height: '50px',
    fontWeight: 'bold',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <div className="home-container">
      <div className="overlay-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '30px 20px'
      }}>
        {/* Back Button */}
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)} // Navigates back to the previous page (e.g., login)
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>

        {/* Centered Main Title */}
        <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>

        {/* Logout Button */}
        <div>
          <LogoutButton />
        </div>
      </div>
      
      <Card
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Faculty Dashboard
          </Typography.Title>
        }
        className="home-card" // Applying consistent styling class
        style={{
          maxWidth: '90%',
          width: '500px', // Consistent width with other dashboards
          margin: '60px auto 10px auto', // Centering card horizontally
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Space direction="vertical" style={{ width: '100%' }} size="large">
          {/* NEW: Search Books for Faculty */}
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/search-books')}>
            Search Books
          </Button>

          {/* My Book History for Faculty */}
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/faculty-book-history')}>
            My Book History
          </Button>

          {/* "Manage Books" button remains removed as per earlier request. */}
        </Space>
      </Card>
    </div>
  );
}
