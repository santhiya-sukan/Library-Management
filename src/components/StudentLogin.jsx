import React from 'react'; // Removed useEffect, useState, useCallback, message imports as they are not directly used in this component's logic.
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message } from 'antd'; // Ensure Form, Input, message are imported
import { ArrowLeftOutlined } from '@ant-design/icons';
import '../styles/login.css';
import '../styles/register.css'; // Using register.css for consistent header styling

export default function StudentLogin() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleLogin = ({ studentId, email, password }) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    // Find the user based on studentId (which is 'id' in registeredUsers), email, and password
    const user = users.find(u => u.id === studentId && u.gmail === email && u.password === password);

    if (user) {
      // Store logged-in user's ID and type in localStorage for other components to use
      localStorage.setItem('loggedInUserId', user.id);
      localStorage.setItem('loggedInUserType', 'Student');
      
      message.success('Student login successful!');
      navigate('/student'); // Redirect to student dashboard after successful login
    } else {
      message.error('Invalid student credentials. Please check your Student ID, Email, and Password.');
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
        {/* Back Button to navigate to the previous page (e.g., Home) */}
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>
        {/* Centered Main Title for the application header */}
        <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>
        {/* Placeholder div to maintain consistent spacing on the right side of the header */}
        <div></div> 
      </div>

      <Card
        title={
          // Card title for the login form
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Student Login
          </Typography.Title>
        }
        className="login-card" // Apply consistent styling class
        style={{
          maxWidth: '90%', // Responsive width for the card
          width: '500px', // Fixed width on larger screens
          margin: '60px auto 10px auto', // Centering the card horizontally with top/bottom margin
          borderRadius: '10px', // Rounded corners
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)' // Subtle shadow
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleLogin}>
          {/* Form Item for Student ID input */}
          <Form.Item name="studentId" label="Student ID" rules={[{ required: true, message: 'Please enter your Student ID!' }]}>
            <Input />
          </Form.Item>
          {/* Form Item for Email input with email type validation */}
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email!' }]}>
            <Input />
          </Form.Item>
          {/* Form Item for Password input with password mask */}
          <Form.Item name="password" label="Password" rules={[{ required: true, message: 'Please enter your password!' }]}>
            <Input.Password />
          </Form.Item>
          {/* Submit button for the login form */}
          <Button type="primary" htmlType="submit" block>Login</Button>
        </Form>
      </Card>
    </div>
  );
}
