import React, { useState, useEffect } from 'react';
import { Card, Form, Input, DatePicker, Button, Typography, Row, Col, message, Space } from 'antd'; // Added Space
import dayjs from 'dayjs';
import { ArrowLeftOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons'; // Added Icons
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css'; // Using register.css for consistent styling

export default function ReturnBook() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [displayMessage, setDisplayMessage] = useState({ type: '', text: '' }); // New state for on-page message

  // useEffect to clear the on-page message after a few seconds
  useEffect(() => {
    if (displayMessage.text) {
      const timer = setTimeout(() => {
        setDisplayMessage({ type: '', text: '' });
        console.log('ReturnBook: On-page message hidden after timeout.');
      }, 5000); // Hide after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [displayMessage]);

  const handleReturn = (values, type) => {
    console.log('ReturnBook: Attempting to return book with values:', values, 'and type:', type);
    setDisplayMessage({ type: '', text: '' }); // Clear previous message

    const issuedBooks = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
    // Find the specific book to return
    const foundIndex = issuedBooks.findIndex(
      book => book.userId === values.userId && book.bookId === values.bookId && book.type === type
    );

    if (foundIndex === -1) {
      const msg = 'No such issued book record found.';
      message.error(msg); // Ant Design popup
      setDisplayMessage({ type: 'error', text: msg }); // On-page message
      console.error('ReturnBook: No matching issued record found for userId:', values.userId, 'bookId:', values.bookId, 'type:', type);
      return;
    }

    const found = issuedBooks[foundIndex];
    const remaining = issuedBooks.filter((_, index) => index !== foundIndex); // Remove the returned book

    // Add to returned books record
    const returnRecord = {
      ...found,
      // CORRECTED: Changed 'returnedDate' to 'returnDate' to match StudentBookHistory.jsx
      returnDate: values.returnDate.format('MM/DD/YYYY'), 
    };

    // Update returned books in localStorage
    const returnedBooks = JSON.parse(localStorage.getItem('returnedBooks') || '[]'); // Use a single key for all returned books
    returnedBooks.push(returnRecord);
    localStorage.setItem('returnedBooks', JSON.stringify(returnedBooks));
    console.log('ReturnBook: Record added to returnedBooks in localStorage.');

    // Update issued books in localStorage
    localStorage.setItem('issuedBooks', JSON.stringify(remaining));
    console.log('ReturnBook: Issued book removed from issuedBooks in localStorage.');


    // Increment book quantity in 'books' list
    const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
    const updatedBooks = allBooks.map(book =>
      book.bookId === values.bookId
        ? { ...book, quantity: (book.quantity || 0) + 1 } // Ensure quantity is a number
        : book
    );
    localStorage.setItem('books', JSON.stringify(updatedBooks));
    console.log('ReturnBook: Book quantity incremented in main books list.');


    // Success message for Ant Design popup (optional, but good for immediate feedback)
    message.success(`${type} return recorded successfully for Book "${found.bookTitle}".`);
    
    // On-page success message
    setDisplayMessage({
      type: 'success',
      text: `${type} return recorded successfully for Book "${found.bookTitle}".`
    });

    form.resetFields();
    console.log('ReturnBook: Form reset and success message displayed.');
  };

  const handleFinishFailed = (errorInfo) => {
    console.error('ReturnBook: Form submission failed due to validation errors:', errorInfo);
    let errorTexts = [];
    errorInfo.errorFields.forEach(field => {
      errorTexts.push(`${field.errors.join(', ')} for ${field.name.join(' ')}`);
    });
    const combinedError = 'Please correct the following: ' + errorTexts.join('; ');
    message.error(combinedError); // Ant Design popup
    setDisplayMessage({ type: 'error', text: combinedError }); // On-page message
  };

  const messageStyle = displayMessage.type === 'success' ?
    { // Success style
      backgroundColor: '#e6ffe6',
      border: '1px solid #70a670',
      color: '#1a5d1a'
    } :
    { // Error style
      backgroundColor: '#ffe6e6',
      border: '1px solid #a67070',
      color: '#a61a1a'
    };

  const messageIcon = displayMessage.type === 'success' ?
    <CheckCircleOutlined style={{ color: '#1a5d1a' }} /> :
    <ExclamationCircleOutlined style={{ color: '#a61a1a' }} />;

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
          onClick={() => navigate(-1)} // Navigate back to previous page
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
        className="register-card" // Consistent styling
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Return Book
          </Typography.Title>
        }
        style={{
          maxWidth: '90%',
          width: '800px', // Adjusted width for consistent form size
          margin: '30px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }} // Add body style for consistency
      >
        <Form form={form} layout="vertical" onFinishFailed={handleFinishFailed}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Student/Faculty ID" name="userId" rules={[{ required: true, message: 'Please enter User ID!' }]}>
                <Input style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Book ID" name="bookId" rules={[{ required: true, message: 'Please enter Book ID!' }]}>
                <Input style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="Return Date" name="returnDate" rules={[{ required: true, message: 'Please select Return Date!' }]}>
                <DatePicker format="MM/DD/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            {/* Empty col for alignment if only one date picker */}
            <Col span={12}></Col> 
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item>
                <Button
                  type="primary"
                  block
                  onClick={() => form.validateFields().then(values => handleReturn(values, 'Student'))}
                  style={{ backgroundColor: '#28a745', borderColor: '#28a745' }} // Green color
                >
                  Return Book (Student)
                </Button>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item>
                <Button
                  type="primary"
                  block
                  onClick={() => form.validateFields().then(values => handleReturn(values, 'Faculty'))}
                  style={{ backgroundColor: '#007bff', borderColor: '#007bff' }} // Blue color
                >
                  Return Book (Faculty)
                </Button>
              </Form.Item>
            </Col>
          </Row>
        </Form>

        {displayMessage.text && ( // Conditionally render the on-page message
          <Typography.Text
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: '16px',
              fontSize: '18px',
              fontWeight: 'bold',
              padding: '12px 20px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              width: 'fit-content',
              marginInline: 'auto',
              ...messageStyle // Apply dynamic style based on message type
            }}
          >
            <Space>
              {messageIcon} {displayMessage.text}
            </Space>
          </Typography.Text>
        )}
      </Card>
    </div>
  );
}
