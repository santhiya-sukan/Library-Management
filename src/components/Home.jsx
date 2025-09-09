// components/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Card, Space } from 'antd';
import '../styles/home.css'; // Ensure this path is correct

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="overlay-header">
        <Typography.Title level={2} className="header-title">
          GROWMINDZ    LIBRARY
        </Typography.Title>
      </div>

      <Card className="home-card">
        <Typography.Title level={1} className="welcome-text">
          Welcome to GrowMindz Library
        </Typography.Title>

        <Space direction="vertical" className="button-group" size="large">
          <Button className="home-button" onClick={() => navigate('/login-admin')}>
            Login as Admin
          </Button>
          <Button className="home-button" onClick={() => navigate('/login-student')}>
            Login as Student
          </Button>
          <Button className="home-button" onClick={() => navigate('/login-faculty')}>
            Login as Faculty
          </Button>
        </Space>
      </Card>
    </div>
  );
}
