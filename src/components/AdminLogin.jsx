import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message, Space } from 'antd'; // Added Space
import { ArrowLeftOutlined } from '@ant-design/icons'; // Added ArrowLeftOutlined
import '../styles/login.css';

export default function AdminLogin() {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleLogin = ({ username, password }) => {
    if (username === 'admin' && password === 'admin123') {
      navigate('/admin');
    } else {
      message.error('Invalid admin credentials');
    }
  };

  return (
    <div className="login-container">
      <div className="overlay-header">
        {/* Back Button added here */}
        <Space size="middle" className="header-buttons-left" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)' }}>
          <Button
            type="primary"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/')} // Navigate back to the Home page
            style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
          >
            Back
          </Button>
        </Space>
        <Typography.Title level={2} style={{ color: 'white', margin: 0, width: '100%', textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>
      </div>

      <Card
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Admin Login
          </Typography.Title>
        }
        className="login-card"
      >
        <Form
          form={form}
          layout="horizontal"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          onFinish={handleLogin}
          style={{ fontSize: '20px' }}
        >
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: 'Please enter your username' }]}
          >
            <Input className="custom-input" placeholder="Enter admin username" style={{ fontSize: '20px' }} />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password className="custom-input" placeholder="Enter password" style={{ fontSize: '20px' }} />
          </Form.Item>

          <Form.Item wrapperCol={{ span: 24 }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                backgroundColor: 'rgba(24, 201, 208, 0.95)',
                borderColor: '#20c997',
                fontSize: '16px'
              }}
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
