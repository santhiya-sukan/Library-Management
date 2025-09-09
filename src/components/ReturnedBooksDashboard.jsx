import React from 'react';
import { Card, Button, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons'; // Added for Back button icon
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists
import '../styles/register.css'; // Using register.css for consistent styling (includes register-container, register-card, overlay-header)

export default function ReturnedBooksDashboard() {
  const navigate = useNavigate();

  const buttonStyle = {
    backgroundColor: '#00bcd4', // A distinct color for these buttons
    borderColor: '#00bcd4',
    fontSize: '18px',
    height: '50px',
    fontWeight: 'bold',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  return (
    <div className="register-container"> {/* Consistent background/centering */}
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
          onClick={() => navigate(-1)} // Navigate back to Admin Dashboard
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
        className="register-card" // Consistent card styling
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Returned Books Info
          </Typography.Title>
        }
        style={{
          maxWidth: '90%', // Standard width for forms/dashboards
          width: '500px', // Example width, adjust as needed
          margin: '60px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/returned-books-student')}>
            Student Returned Books
          </Button>
          <Button type="primary" block style={buttonStyle} onClick={() => navigate('/returned-books-faculty')}>
            Faculty Returned Books
          </Button>
        </Space>
      </Card>
    </div>
  );
}
