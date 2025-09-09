import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, Select, message, Typography, Space } from 'antd';
import { CheckCircleOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists in the same components folder
import '../styles/register.css';

const branches = ['CSE', 'ECE', 'MECH', 'EEE', 'CIVIL'];

export default function RegisterUser() {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false); // State for on-page success message
  const navigate = useNavigate(); // Initialize navigate hook

  // useEffect to observe changes in the 'submitted' state for debugging
  useEffect(() => {
    console.log('RegisterUser: submitted state changed to:', submitted);
    // If submitted becomes true, set a timeout to hide the message
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        console.log('RegisterUser: On-page success message hidden after timeout.');
      }, 3000); // Hide after 3 seconds
      return () => clearTimeout(timer); // Clean up the timer if component unmounts or state changes before timeout
    }
  }, [submitted]);

  const handleSubmit = (values) => {
    console.log('RegisterUser: Form submitted with values:', values);

    // Hide previous on-page success message if any, for a new submission attempt
    setSubmitted(false);
    console.log('RegisterUser: setSubmitted(false) called at start of handleSubmit.');

    // Retrieve existing users from localStorage
    const storedUsersJson = localStorage.getItem('registeredUsers');
    console.log('RegisterUser: Raw storedUsers from localStorage (before parse):', storedUsersJson);

    let users = [];
    try {
      users = JSON.parse(storedUsersJson || '[]');
      console.log('RegisterUser: Successfully parsed existing users array:', users);
    } catch (error) {
      console.error('RegisterUser: Error parsing localStorage data:', error);
      message.error('Issue with stored user data. Please clear browser storage if problem persists.');
      localStorage.removeItem('registeredUsers');
      console.log('RegisterUser: Cleared potentially corrupted localStorage data for "registeredUsers".');
    }

    // Check if user with this email already exists based on gmail
    const exists = users.some((u) => u.gmail === values.gmail);
    if (exists) {
      message.error('User with this email already exists. Please use a different email address.');
      console.log('RegisterUser: User with this email already exists, stopping submission.');
      return;
    }

    // Ensure values is a clean, plain object before pushing
    const newUser = { ...values };
    users.push(newUser);
    console.log('RegisterUser: Users array *before* JSON.stringify and save:', users);

    // Save updated array back to localStorage
    try {
      const usersToSave = JSON.stringify(users);
      localStorage.setItem('registeredUsers', usersToSave);

      message.success('User registered successfully'); // Ant Design notification
      setSubmitted(true); // Show on-page success message
      console.log('RegisterUser: setSubmitted(true) called after successful save.');

      // Verify content immediately after saving
      const verifyStoredJson = localStorage.getItem('registeredUsers');
      console.log('RegisterUser: VERIFICATION - Raw data in localStorage *after* saving:', verifyStoredJson);
      try {
        const verifyParsedUsers = JSON.parse(verifyStoredJson);
        console.log('RegisterUser: VERIFICATION - Parsed data in localStorage *after* saving:', verifyParsedUsers);
      } catch (parseError) {
        console.error('RegisterUser: VERIFICATION - Failed to parse data just saved to localStorage:', parseError);
        message.error('Verification failed: Data saved appears corrupted.');
      }

    } catch (error) {
      message.error('Failed to save user: ' + error.message);
      console.error('RegisterUser: Error saving to localStorage:', error);
      return;
    }

    // Reset form fields
    form.resetFields();
    console.log('RegisterUser: Form fields reset.');
    // The 'submitted' state will be handled by the useEffect for hiding.
  };

  // Log the 'submitted' state every time the component renders
  console.log('RegisterUser: Component rendering. submitted state is currently:', submitted);

  return (
    <div className="register-container">
      {/* Apply flexbox styles directly to overlay-header for precise alignment */}
      <div className="overlay-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between', // Pushes items to ends and centers middle
        width: '100%',
        padding: '30px 20px' // Adjust padding as needed for vertical position
      }}>
        {/* Back Button on the far left */}
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)} // Navigate back to the previous page
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }} /* Removed marginLeft as flexbox handles it */
        >
          Back
        </Button>

        {/* Centered Main Title - takes up remaining space and centers text */}
        <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>

        {/* Logout Button on the far right */}
        {/* Removed marginRight as flexbox handles it */}
        <div> 
          <LogoutButton />
        </div>
      </div>

      <Card title="Register Student" className="register-card">
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="id" label="Student ID" rules={[{ required: true }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="fullName" label="Full Name" rules={[{ required: true }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="gmail" label="Gmail" rules={[{ required: true }, { type: 'email' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true }]}>
            <Input.Password style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  return value === getFieldValue('password')
                    ? Promise.resolve()
                    : Promise.reject('Passwords do not match');
                },
              }),
            ]}
          >
            <Input.Password style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="address" label="Address" rules={[{ required: true }]}>
            <Input.TextArea style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="branch" label="Branch" rules={[{ required: true }]}>
            <Select style={{ width: '100%' }} options={branches.map((b) => ({ value: b, label: b }))} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Register Student
            </Button>
          </Form.Item>
        </Form>
        {submitted && ( // Conditionally render the on-page success message
          <Typography.Text
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: '16px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#1a5d1a',
              backgroundColor: '#e6ffe6',
              padding: '12px 20px',
              borderRadius: '8px',
              border: '1px solid #70a670',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <Space>
              <CheckCircleOutlined style={{ color: '#1a5d1a' }} /> Registration successfully submitted!
            </Space>
          </Typography.Text>
        )}
      </Card>
    </div>
  );
}
