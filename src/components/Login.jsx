// components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Form, Input, Button, Select, Typography, message } from 'antd';
import '../styles/backgrounds.css';

export default function Login() {
  const [form] = Form.useForm();
  const [role, setRole] = useState('Admin');
  const navigate = useNavigate();

  const handleLogin = (values) => {
    const { gmail, password } = values;

    if (role === 'Admin') {
      if (gmail === 'admin@gmail.com' && password === 'admin123') {
        navigate('/admin');
      } else {
        message.error('Invalid admin credentials');
      }
    } else if (role === 'Student') {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = users.find(u => u.gmail === gmail && u.password === password);
      if (user) {
        navigate('/student');
      } else {
        message.error('Invalid student credentials');
      }
    } else if (role === 'Faculty') {
      const faculty = JSON.parse(localStorage.getItem('registeredFaculty') || '[]');
      const user = faculty.find(u => u.gmail === gmail && u.password === password);
      if (user) {
        navigate('/faculty');
      } else {
        message.error('Invalid faculty credentials');
      }
    }
  };

  return (
    <div className="admin-bg">
      <Card
        title={<Typography.Title level={3}>Library Login</Typography.Title>}
        style={{
          maxWidth: 400,
          margin: 'auto',
          backgroundColor: 'rgba(255,255,255,0.95)',
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleLogin}>
          <Form.Item label="Role" name="role" initialValue={role}>
            <Select onChange={(value) => setRole(value)} defaultValue="Admin">
              <Select.Option value="Admin">Admin</Select.Option>
              <Select.Option value="Student">Student</Select.Option>
              <Select.Option value="Faculty">Faculty</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Gmail"
            name="gmail"
            rules={[{ required: true, message: 'Please enter your Gmail' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
