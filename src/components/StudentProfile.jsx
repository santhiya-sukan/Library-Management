// components/StudentProfile.jsx
import React, { useState, useEffect } from 'react';
import { Card, Button, Typography, Form, Input, Spin, Alert } from 'antd';
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton component exists
import '../styles/dashboard.css'; // Assuming this CSS file exists
import '../styles/register.css'; // Using register.css for consistent header styling

const { Title, Text } = Typography;

export default function StudentProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [studentData, setStudentData] = useState(null);
  const [error, setError] = useState(null);

  // Mock student ID (in a real app, this would come from authentication context)
  const loggedInStudentId = 'student123'; // Example ID for demonstration

  useEffect(() => {
    const fetchStudentProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        // --- Mocking API call for demonstration ---
        // In a real application, you would fetch data from your backend
        // based on the loggedInStudentId.
        // Example: const response = await fetch(`/api/students/${loggedInStudentId}`);
        //          const data = await response.json();
        
        // Simulate a network request delay
        await new Promise(resolve => setTimeout(resolve, 1000)); 

        // Placeholder data for demonstration
        // Replace this with actual data fetched from your backend
        const mockProfileData = {
          student123: {
            id: 'student123',
            name: 'John Doe',
            email: 'john.doe@example.com',
            major: 'Computer Science',
            enrollmentDate: '2022-09-01',
            contact: '123-456-7890',
            address: '123 Main St, Anytown, USA',
            // Add other profile specific fields as needed, e.g., 'department', 'dob', etc.
          },
          // You can add more mock data for other student IDs if needed for testing different scenarios
          // 'student456': { id: 'student456', name: 'Jane Smith', ... }
        };

        const data = mockProfileData[loggedInStudentId];

        if (data) {
          setStudentData(data);
        } else {
          // If no data is found for the mock ID, set an appropriate error
          setError('Student profile data not found for this ID.');
        }
      } catch (err) {
        // Catch any errors during the mock data fetching or actual API call
        console.error('Error fetching student profile:', err);
        setError('Failed to fetch student profile. Please try again later.');
      } finally {
        setLoading(false); // Ensure loading state is reset after fetch attempt
      }
    };

    // Call the fetch function when the component mounts or loggedInStudentId changes
    fetchStudentProfile();
  }, [loggedInStudentId]); // Dependency array: useEffect runs when loggedInStudentId changes

  return (
    <div className="home-container">
      {/* Header section with Back button, Title, and Logout button */}
      <div className="overlay-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '30px 20px'
      }}>
        {/* Back Button: Navigates to the previous page in history */}
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>

        {/* Centered Main Title for the application */}
        <Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Title>
        {/* Logout Button component */}
        <div>
          <LogoutButton />
        </div>
      </div>
      
      {/* Main content card for Student Profile */}
      <Card
        title={
          // Card title for "My Profile"
          <Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            My Profile
          </Title>
        }
        className="home-card" // Applying CSS class for consistent styling
        style={{
          maxWidth: '90%', // Responsive width
          width: '600px', // Fixed width for desktop, adjusts with maxWidth
          margin: '60px auto 10px auto', // Auto horizontal margin for centering
          borderRadius: '10px', // Rounded corners for the card
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)' // Subtle shadow for depth
        }}
      >
        {/* Conditional rendering based on loading, error, or data availability */}
        {loading ? (
          // Display a loading spinner while fetching data
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin size="large" />
            <Text type="secondary" style={{ display: 'block', marginTop: '10px' }}>Loading student profile...</Text>
          </div>
        ) : error ? (
          // Display an error alert if an error occurred
          <Alert message="Error" description={error} type="error" showIcon />
        ) : studentData ? (
          // Display the student profile details in a form
          <Form 
            layout="vertical" // Labels are above input fields
            initialValues={studentData} // Populate form with fetched data
            disabled // Make form fields read-only for display purposes
          >
            {/* Form Item for Student ID */}
            <Form.Item label="Student ID" name="id">
              <Input />
            </Form.Item>
            {/* Form Item for Name */}
            <Form.Item label="Name" name="name">
              <Input />
            </Form.Item>
            {/* Form Item for Email */}
            <Form.Item label="Email" name="email">
              <Input />
            </Form.Item>
            {/* Form Item for Major */}
            <Form.Item label="Major" name="major">
              <Input />
            </Form.Item>
            {/* Form Item for Enrollment Date */}
            <Form.Item label="Enrollment Date" name="enrollmentDate">
              <Input />
            </Form.Item>
            {/* Form Item for Contact Number */}
            <Form.Item label="Contact Number" name="contact">
              <Input />
            </Form.Item>
            {/* Form Item for Address with TextArea */}
            <Form.Item label="Address" name="address">
              <Input.TextArea autoSize={{ minRows: 2, maxRows: 6 }} />
            </Form.Item>
            {/* You can add more Form.Item components for other profile fields here */}
          </Form>
        ) : (
          // Display an info alert if no profile data is found after loading
          <Alert message="No Profile Found" description="Could not load student profile details." type="info" showIcon />
        )}
      </Card>
    </div>
  );
}
