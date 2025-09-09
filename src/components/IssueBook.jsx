import React, { useState, useEffect } from 'react';
import { Card, Form, Input, DatePicker, Button, message, Typography, Row, Col, Space } from 'antd';
import dayjs from 'dayjs';
import { ArrowLeftOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css'; // Using register.css for consistent styling (includes register-container, register-card, overlay-header)

export default function IssueBook() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [displayMessage, setDisplayMessage] = useState({ type: '', text: '' }); // State for on-page message

  // useEffect to clear the on-page message after a few seconds
  useEffect(() => {
    if (displayMessage.text) {
      const timer = setTimeout(() => {
        setDisplayMessage({ type: '', text: '' });
        console.log('IssueBook: On-page message hidden after timeout.');
      }, 5000); // Hide after 5 seconds
      return () => clearTimeout(timer);
    }
  }, [displayMessage]);

  // Handler for Issue Date change to auto-fill Due Date
  const handleIssueDateChange = (date) => {
    if (date) {
      const dueDate = date.add(7, 'day'); // Add 7 days to the issue date
      form.setFieldsValue({
        dueDate: dueDate,
      });
      console.log('IssueBook: Due Date auto-filled to:', dueDate.format('MM/DD/YYYY'));
    } else {
      form.setFieldsValue({
        dueDate: null, // Clear due date if issue date is cleared
      });
      console.log('IssueBook: Issue Date cleared, clearing Due Date.');
    }
  };

  const handleIssue = (values, type) => {
    console.log('IssueBook: Attempting to issue book with values:', values, 'and type:', type);
    setDisplayMessage({ type: '', text: '' }); // Clear previous message

    // Retrieve existing books to update quantity
    const allBooks = JSON.parse(localStorage.getItem('books') || '[]');
    const bookToIssue = allBooks.find(book => book.bookId === values.bookId);

    if (!bookToIssue) {
      const msg = 'Book ID not found in library.';
      message.error(msg); // Ant Design popup
      setDisplayMessage({ type: 'error', text: msg }); // On-page message
      console.error('IssueBook: Book ID not found:', values.bookId);
      return;
    }
    console.log('IssueBook: Found book:', bookToIssue.title, 'Quantity:', bookToIssue.quantity);

    if (bookToIssue.quantity <= 0) {
      const msg = `Book "${bookToIssue.title}" is out of stock.`;
      message.error(msg); // Ant Design popup
      setDisplayMessage({ type: 'error', text: msg }); // On-page message
      console.error('IssueBook: Book is out of stock:', bookToIssue.bookId);
      return;
    }

    // Check if user/faculty exists (simple check, could be more robust)
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const registeredFaculty = JSON.parse(localStorage.getItem('registeredFaculty') || '[]');
    
    let userExists = false;
    if (type === 'Student') {
      userExists = registeredUsers.some(user => user.id === values.userId);
      if (!userExists) {
        console.error('IssueBook: Student ID not found:', values.userId);
      }
    } else { // type === 'Faculty'
      userExists = registeredFaculty.some(faculty => faculty.id === values.userId);
      if (!userExists) {
        console.error('IssueBook: Faculty ID not found:', values.userId);
      }
    }

    if (!userExists) {
      const msg = `${type} ID not found.`;
      message.error(msg); // Ant Design popup
      setDisplayMessage({ type: 'error', text: msg }); // On-page message
      console.error('IssueBook: User/Faculty ID not found:', values.userId, 'Type:', type);
      return;
    }
    console.log('IssueBook: User/Faculty ID found:', values.userId, 'Type:', type);


    // Decrement book quantity
    const updatedBooks = allBooks.map(book =>
      book.bookId === values.bookId
        ? { ...book, quantity: book.quantity - 1 }
        : book
    );
    localStorage.setItem('books', JSON.stringify(updatedBooks));
    console.log('IssueBook: Book quantity decremented and updated in localStorage.');


    // Add to issued books record
    const issuedBooks = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
    const newRecord = {
      ...values,
      type,
      issueDate: values.issueDate.format('MM/DD/YYYY'),
      dueDate: values.dueDate.format('MM/DD/YYYY'),
      // Store current book title and author for easier display later
      bookTitle: bookToIssue.title,
      bookAuthor: bookToIssue.author,
    };
    issuedBooks.push(newRecord);
    localStorage.setItem('issuedBooks', JSON.stringify(issuedBooks));
    console.log('IssueBook: Issued book record added to localStorage.');

    // Success message for Ant Design popup (optional, but good for immediate feedback)
    message.success(`Book "${bookToIssue.title}" issued to ${type} (Quantity remaining: ${bookToIssue.quantity - 1})`);
    
    // On-page success message
    setDisplayMessage({
      type: 'success',
      text: `Book "${bookToIssue.title}" issued to ${type}. Quantity remaining: ${bookToIssue.quantity - 1}.`
    });

    form.resetFields(); // Reset form after successful issue
    console.log('IssueBook: Form reset and success message displayed.');
  };

  const handleFinishFailed = (errorInfo) => {
    console.error('IssueBook: Form submission failed due to validation errors:', errorInfo);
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
          onClick={() => navigate(-1)} // Navigate back to Admin Dashboard or previous page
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
            Issue Book
          </Typography.Title>
        }
        style={{
          maxWidth: '90%', // Standard width for forms
          width: '800px', // Adjusted width for two columns
          margin: '30px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }}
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
              <Form.Item label="Issue Date" name="issueDate" rules={[{ required: true, message: 'Please select Issue Date!' }]}>
                <DatePicker
                  format="MM/DD/YYYY"
                  style={{ width: '100%' }}
                  onChange={handleIssueDateChange} // Added onChange handler
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Due Date" name="dueDate" rules={[{ required: true, message: 'Please select Due Date!' }]}>
                <DatePicker format="MM/DD/YYYY" style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item>
                <Button
                  type="primary"
                  block
                  onClick={() => form.validateFields().then(values => handleIssue(values, 'Student'))}
                  style={{ backgroundColor: '#28a745', borderColor: '#28a745' }} // Green color
                >
                  Issue Book - Student
                </Button>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item>
                <Button
                  type="primary"
                  block
                  onClick={() => form.validateFields().then(values => handleIssue(values, 'Faculty'))}
                  style={{ backgroundColor: '#007bff', borderColor: '#007bff' }} // Blue color
                >
                  Issue Book - Faculty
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
