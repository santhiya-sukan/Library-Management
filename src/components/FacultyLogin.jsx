// components/FacultyLogin.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons'; // Import ArrowLeftOutlined for the back button
import LogoutButton from './LogoutButton'; // Assuming LogoutButton component exists
import '../styles/login.css';
import '../styles/register.css'; // Using register.css for consistent header styling

export default function FacultyLogin() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleLogin = ({ facultyId, email, password }) => {
    // --- DEBUGGING LOGS START ---
    console.log('handleLogin triggered!');
    console.log('Input values:', { facultyId, email, password });
    // --- DEBUGGING LOGS END ---

    const faculty = JSON.parse(localStorage.getItem('registeredFaculty') || '[]');
    // --- DEBUGGING LOGS START ---
    console.log('Registered Faculty from localStorage:', faculty);
    // --- DEBUGGING LOGS END ---

    const user = faculty.find(u => u.id === facultyId && u.gmail === email && u.password === password);

    // --- DEBUGGING LOGS START ---
    console.log('User found (or undefined):', user);
    // --- DEBUGGING LOGS END ---

    if (user) {
      // Store logged-in user's ID and type in localStorage
      localStorage.setItem('loggedInUserId', user.id); 
      localStorage.setItem('loggedInUserType', 'Faculty'); // Store user type as Faculty
      message.success('Faculty login successful!');
      navigate('/faculty'); // Navigate to the faculty dashboard
      // --- DEBUGGING LOGS START ---
      console.log('Login successful, navigating to /faculty');
      // --- DEBUGGING LOGS END ---
    } else {
      message.error('Invalid faculty credentials');
      // --- DEBUGGING LOGS START ---
      console.log('Login failed: Invalid credentials.');
      // --- DEBUGGING LOGS END ---
    }
  };

  return (
    <div className="login-container">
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
          onClick={() => navigate(-1)} // Navigates back to the previous page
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
            Faculty Login
          </Typography.Title>
        }
        className="login-card"
        style={{
          maxWidth: '90%',
          width: '500px',
          margin: '60px auto 10px auto',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleLogin}>
          <Form.Item name="facultyId" label="Faculty ID" rules={[{ required: true, message: 'Please enter your Faculty ID!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true, message: 'Please enter your password!' }]}>
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Login</Button>
        </Form>
      </Card>
    </div>
  );
}
