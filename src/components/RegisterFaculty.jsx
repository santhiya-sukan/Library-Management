import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, message, Typography, Space } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css';

export default function RegisterFaculty() {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false); // State for on-page success message
  const navigate = useNavigate();

  // useEffect to observe changes in the 'submitted' state for debugging and timeout
  useEffect(() => {
    console.log('RegisterFaculty: submitted state changed to:', submitted);
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        console.log('RegisterFaculty: On-page success message hidden after timeout.');
      }, 3000); // Hide after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  const handleSubmit = (values) => {
    console.log('RegisterFaculty: Form submitted with values:', values);

    setSubmitted(false); // Hide previous on-page success message for new attempt
    console.log('RegisterFaculty: setSubmitted(false) called at start of handleSubmit.');

    const storedFacultyJson = localStorage.getItem('registeredFaculty');
    console.log('RegisterFaculty: Raw storedFaculty from localStorage (before parse):', storedFacultyJson);

    let faculty = [];
    try {
      faculty = JSON.parse(storedFacultyJson || '[]');
      console.log('RegisterFaculty: Successfully parsed existing faculty array:', faculty);
    } catch (error) {
      console.error('RegisterFaculty: Error parsing localStorage data:', error);
      message.error('Issue with stored faculty data. Please clear browser storage if problem persists.');
      localStorage.removeItem('registeredFaculty');
      console.log('RegisterFaculty: Cleared potentially corrupted localStorage data for "registeredFaculty".');
    }

    const exists = faculty.some(f => f.gmail === values.gmail);

    if (exists) {
      message.error('Faculty with this email already exists. Please use a different email address.');
      console.log('RegisterFaculty: Faculty with this email already exists, stopping submission.');
      return;
    }

    const newFaculty = { ...values };
    faculty.push(newFaculty);
    console.log('RegisterFaculty: Faculty array *before* JSON.stringify and save:', faculty);

    try {
      const facultyToSave = JSON.stringify(faculty);
      localStorage.setItem('registeredFaculty', facultyToSave);

      message.success('Faculty registered successfully');
      setSubmitted(true);
      console.log('RegisterFaculty: setSubmitted(true) called after successful save.');

      const verifyStoredJson = localStorage.getItem('registeredFaculty');
      console.log('RegisterFaculty: VERIFICATION - Raw data in localStorage *after* saving:', verifyStoredJson);
      try {
        const verifyParsedFaculty = JSON.parse(verifyStoredJson);
        console.log('RegisterFaculty: VERIFICATION - Parsed data in localStorage *after* saving:', verifyParsedFaculty);
      } catch (parseError) {
        console.error('RegisterFaculty: VERIFICATION - Failed to parse data just saved to localStorage:', parseError);
        message.error('Verification failed: Data saved appears corrupted.');
      }

    } catch (error) {
      message.error('Failed to save faculty: ' + error.message);
      console.error('RegisterFaculty: Error saving to localStorage:', error);
      return;
    }

    form.resetFields();
    console.log('RegisterFaculty: Form fields reset.');
  };

  // New handler for failed form submission (validation errors)
  const handleFinishFailed = (errorInfo) => {
    console.error('RegisterFaculty: Form submission failed due to validation errors:', errorInfo);
    // You can iterate through errorInfo.errorFields to show specific messages
    errorInfo.errorFields.forEach(field => {
      message.error(`${field.errors.join(', ')} for ${field.name.join(' ')}`);
    });
  };

  console.log('RegisterFaculty: Component rendering. submitted state is currently:', submitted);

  return (
    <div className="register-container">
      <div className="overlay-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '30px 20px'
      }}>
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>

        <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Typography.Title>

        <div>
          <LogoutButton />
        </div>
      </div>

      <Card
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Register Faculty
          </Typography.Title>
        }
        className="register-card"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          onFinishFailed={handleFinishFailed} // Added onFinishFailed handler
        >
          <Form.Item label="Faculty ID" name="id" rules={[{ required: true, message: 'Please enter Faculty ID!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Full Name" name="fullName" rules={[{ required: true, message: 'Please enter Full Name!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Gmail" name="gmail" rules={[{ required: true, message: 'Please enter Gmail!', type: 'email' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Phone Number" name="phone" rules={[{ required: true, message: 'Please enter Phone Number!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Please enter Password!' }]}>
            <Input.Password style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: 'Please confirm your Password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (value && getFieldValue('password') !== value) {
                    return Promise.reject('The two passwords that you entered do not match!');
                  }
                  return Promise.resolve();
                }
              })
            ]}
          >
            <Input.Password style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Address" name="address" rules={[{ required: true, message: 'Please enter Address!' }]}>
            <Input.TextArea style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Department" name="department" rules={[{ required: true, message: 'Please enter Department!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item> {/* Added Department field */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block>Register Faculty</Button>
          </Form.Item>
        </Form>
        {submitted && (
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
