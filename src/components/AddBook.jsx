import React, { useState, useEffect } from 'react';
import { Card, Form, Input, Button, message, Typography, Space, InputNumber } from 'antd';
import { ArrowLeftOutlined, CheckCircleOutlined, EyeOutlined } from '@ant-design/icons'; // Added EyeOutlined
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists
import '../styles/register.css'; // Using the same CSS for consistent styling

export default function AddBook() {
  const [form] = Form.useForm();
  const [submitted, setSubmitted] = useState(false); // State for on-page success message
  const navigate = useNavigate();

  // useEffect for handling the success message timeout (without navigation)
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        setSubmitted(false);
        console.log('AddBook: On-page success message hidden after timeout.');
      }, 3000); // Hide after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [submitted]); // Removed navigate from dependency array

  const handleAddBook = (values) => {
    console.log('AddBook: Form submitted with values:', values);

    setSubmitted(false); // Hide previous on-page success message for new attempt

    const storedBooksJson = localStorage.getItem('books');
    console.log('AddBook: Raw storedBooks from localStorage (before parse):', storedBooksJson);

    let books = [];
    try {
      books = JSON.parse(storedBooksJson || '[]');
      console.log('AddBook: Successfully parsed existing books array:', books);
    } catch (error) {
      console.error('AddBook: Error parsing localStorage data:', error);
      message.error('Issue with stored book data. Please clear browser storage if problem persists.');
      localStorage.removeItem('books');
      console.log('AddBook: Cleared potentially corrupted localStorage data for "books".');
    }

    // Check if book with this ID or ISBN already exists
    const existsById = books.some(book => book.bookId === values.bookId);
    const existsByIsbn = books.some(book => book.isbn === values.isbn);

    if (existsById) {
      message.error('Book with this ID already exists. Please use a different ID.');
      console.log('AddBook: Book with this ID already exists, stopping submission.');
      return;
    }
    if (existsByIsbn) {
      message.error('Book with this ISBN already exists. Please use a different ISBN.');
      console.log('AddBook: Book with this ISBN already exists, stopping submission.');
      return;
    }

    const updatedBooks = [...books, { ...values }]; // Ensure values is a clean object
    try {
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      message.success('Book added successfully');
      setSubmitted(true); // Show on-page success message
      form.resetFields(); // Reset fields immediately
      console.log('AddBook: Book added and saved:', values);
    } catch (error) {
      message.error('Failed to add book: ' + error.message);
      console.error('AddBook: Error saving book:', error);
    }
  };

  // Handler for failed form submission (validation errors)
  const handleFinishFailed = (errorInfo) => {
    console.error('AddBook: Form submission failed due to validation errors:', errorInfo);
    errorInfo.errorFields.forEach(field => {
      message.error(`${field.errors.join(', ')} for ${field.name.join(' ')}`);
    });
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
          onClick={() => navigate('/manage-books')} // Navigate specifically to the books list page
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
            Add New Book
          </Typography.Title>
        }
        style={{
          maxWidth: '90%', // Standard width for forms
          width: '500px',
          margin: '60px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Form form={form} layout="vertical" onFinish={handleAddBook} onFinishFailed={handleFinishFailed}>
          <Form.Item label="Book ID" name="bookId" rules={[{ required: true, message: 'Please enter Book ID!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Title" name="title" rules={[{ required: true, message: 'Please enter Title!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Author" name="author" rules={[{ required: true, message: 'Please enter Author!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="ISBN" name="isbn" rules={[{ required: true, message: 'Please enter ISBN!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Publisher" name="publisher" rules={[{ required: true, message: 'Please enter Publisher!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Published Year" name="year" rules={[{ required: true, message: 'Please enter Published Year!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="Genre" name="genre" rules={[{ required: true, message: 'Please enter Genre!' }]}>
            <Input style={{ width: '100%' }} />
          </Form.Item>
          {/* Quantity field */}
          <Form.Item label="Quantity" name="quantity" rules={[{ required: true, message: 'Please enter Quantity!' }, { type: 'number', min: 1, message: 'Quantity must be a positive number!' }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" style={{marginTop: '-50px'}} htmlType="submit" block>Add Book</Button>
          </Form.Item>
          <Form.Item style={{ marginBottom: 0 }}> {/* Removed default bottom margin from Form.Item */}
            <Button
              type="primary"
              icon={<EyeOutlined />}
              onClick={() => navigate('/manage-books')}
              block
              style={{
                marginTop: '-20px', // Kept this for consistent spacing from the Add button above it
                backgroundColor: '#007bff',
                borderColor: '#007bff',
                color: 'white',
                fontWeight: 'bold',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              View Books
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
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              width: 'fit-content',
              marginInline: 'auto'
            }}
          >
            <Space>
              <CheckCircleOutlined style={{ color: '#1a5d1a' }} /> Book successfully added!
            </Space>
          </Typography.Text>
        )}
      </Card>
    </div>
  );
}
