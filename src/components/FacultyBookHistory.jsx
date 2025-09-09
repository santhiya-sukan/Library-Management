// components/FacultyBookHistory.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Card, Button, Typography, Spin, Alert, Table, Space, message } from 'antd'; // Removed Popconfirm
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, ReloadOutlined } from '@ant-design/icons'; // Removed DeleteOutlined
import LogoutButton from './LogoutButton'; // Assuming LogoutButton component exists
import '../styles/dashboard.css'; // For general layout and card styling
import '../styles/register.css'; // For consistent header styling

const { Title, Text } = Typography;

export default function FacultyBookHistory() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [error, setError] = useState(null);

  // States to store the dynamically fetched logged-in user ID and Type from localStorage
  const [loggedInUserId, setLoggedInUserId] = useState(null);
  const [loggedInUserType, setLoggedInUserType] = useState(null);

  // Effect hook to retrieve logged-in user details from localStorage when the component mounts
  useEffect(() => {
    const userId = localStorage.getItem('loggedInUserId');
    const userType = localStorage.getItem('loggedInUserType');
    // Ensure that the logged-in user is a Faculty member
    if (userId && userType === 'Faculty') {
      setLoggedInUserId(userId);
      setLoggedInUserType(userType);
      console.log('FacultyBookHistory: Logged in as', userType, 'with ID:', userId);
    } else {
      // If not logged in as Faculty, show an error and redirect to faculty login page
      message.error('Please log in as a Faculty member to view your book history.');
      navigate('/login-faculty'); 
    }
  }, [navigate]);

  // Column definitions for the "Currently Issued Books" table
  const issuedBooksColumns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (_, __, index) => index + 1,
      width: '5%',
    },
    {
      title: 'Book Title',
      dataIndex: 'bookTitle',
      key: 'bookTitle',
    },
    {
      title: 'Author',
      dataIndex: 'bookAuthor',
      key: 'bookAuthor',
    },
    {
      title: 'Issue Date',
      dataIndex: 'issueDate',
      key: 'issueDate',
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
    },
    // Removed 'Actions' column for issued books
  ];

  // Column definitions for the "Previously Returned Books" table
  const returnedBooksColumns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (_, __, index) => index + 1,
      width: '5%',
    },
    {
      title: 'Book Title',
      dataIndex: 'bookTitle',
      key: 'bookTitle',
    },
    {
      title: 'Author',
      dataIndex: 'bookAuthor',
      key: 'bookAuthor',
    },
    {
      title: 'Return Date',
      dataIndex: 'returnDate',
      key: 'returnDate',
    },
    // Removed 'Actions' column for returned books
  ];

  // Function to fetch issued and returned books from localStorage, memoized
  const fetchData = useCallback(async () => {
    if (!loggedInUserId || loggedInUserType !== 'Faculty') {
      setLoading(false); 
      return; 
    }

    setLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 500)); 

      const allIssued = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
      const facultyIssued = allIssued.filter(
        (book) => book.userId === loggedInUserId && book.type === 'Faculty'
      );
      setIssuedBooks(facultyIssued);

      const allReturned = JSON.parse(localStorage.getItem('returnedBooks') || '[]');
      const facultyReturned = allReturned.filter(
        (book) => book.userId === loggedInUserId && book.type === 'Faculty'
      );
      setReturnedBooks(facultyReturned);

    } catch (err) {
      console.error('Error fetching faculty book history from localStorage:', err);
      setError('Failed to load your book history. Please ensure data is available.');
    } finally {
      setLoading(false);
    }
  }, [loggedInUserId, loggedInUserType]);

  // Removed handleDeleteIssuedBook function
  // Removed handleDeleteAllIssuedBooks function
  // Removed handleDeleteReturnedBook function
  // Removed handleDeleteAllReturnedBooks function

  // Effect hook to trigger fetchData when its dependencies change
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="home-container">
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
          onClick={() => navigate(-1)} 
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>

        {/* Centered Main Title */}
        <Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Title>
        {/* Logout Button */}
        <div>
          <LogoutButton />
        </div>
      </div>
      
      <Card
        title={
          <Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            My Book History ({loggedInUserType && loggedInUserId ? `${loggedInUserType} ID: ${loggedInUserId}` : 'Loading...'})
          </Title>
        }
        className="home-card"
        style={{
          maxWidth: '90%',
          width: '1000px', 
          margin: '60px auto 10px auto',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin size="large" />
            <Text type="secondary" style={{ display: 'block', marginTop: '10px' }}>Loading your book history...</Text>
          </div>
        ) : error ? (
          <Alert message="Error" description={error} type="error" showIcon />
        ) : (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* Section for Currently Issued Books */}
            <Title level={4} style={{ marginTop: '20px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
              Currently Issued Books (Faculty)
            </Title>
            {issuedBooks.length > 0 ? (
              <Table 
                columns={issuedBooksColumns} 
                dataSource={issuedBooks} 
                rowKey={(record, index) => `issued-${record.userId}-${record.bookId}-${record.issueDate}-${index}`}
                pagination={{ pageSize: 5 }}
                scroll={{ x: 'max-content' }}
                bordered
              />
            ) : (
              <Alert message="No Books Issued" description={`You currently have no books issued as ${loggedInUserType || 'this user'}.`} type="info" showIcon />
            )}
            {/* Removed "Delete All Issued Books" button and its conditional rendering */}

            {/* Section for Previously Returned Books */}
            <Title level={4} style={{ marginTop: '40px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
              Previously Returned Books (Faculty)
            </Title>
            {returnedBooks.length > 0 ? (
              <Table 
                columns={returnedBooksColumns} 
                dataSource={returnedBooks} 
                rowKey={(record, index) => `returned-${record.userId}-${record.bookId}-${record.returnDate}-${index}`}
                pagination={{ pageSize: 5 }}
                scroll={{ x: 'max-content' }}
                bordered
              />
            ) : (
              <Alert message="No Books Returned" description={`You have not returned any books yet as ${loggedInUserType || 'this user'}.`} type="info" showIcon />
            )}
            <Space style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}>
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={fetchData}
                style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
              >
                Refresh Book History
              </Button>
              {/* Removed "Delete All Returned Books" button and its conditional rendering */}
            </Space>
          </Space>
        )}
      </Card>
    </div>
  );
}
