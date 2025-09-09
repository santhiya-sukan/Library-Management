import React, { useEffect, useState, useCallback } from 'react';
import { Card, Table, Typography, Button, Space, message } from 'antd';
import { ReloadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css'; // Consistent styling

export default function MyIssuedBooks() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [loggedInUserId, setLoggedInUserId] = useState(null);
  const [loggedInUserType, setLoggedInUserType] = useState(null);

  // Effect to get logged-in user ID and Type from localStorage
  useEffect(() => {
    const userId = localStorage.getItem('loggedInUserId');
    const userType = localStorage.getItem('loggedInUserType');
    if (userId && userType) {
      setLoggedInUserId(userId);
      setLoggedInUserType(userType);
      console.log('MyIssuedBooks: Logged in as', userType, 'with ID:', userId);
    } else {
      message.error('User not logged in. Please log in to view your issued books.');
      navigate('/login-student'); // Redirect to login if no user is logged in
    }
  }, [navigate]);

  // Function to fetch and filter issued books, memoized with useCallback
  const fetchMyIssuedBooks = useCallback(() => {
    if (!loggedInUserId || !loggedInUserType) {
      console.log('MyIssuedBooks: User ID or Type not available, skipping fetch.');
      return;
    }

    console.log('MyIssuedBooks: Fetching issued books for', loggedInUserType, 'ID:', loggedInUserId);
    const issued = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
    
    // Filter books issued specifically to this logged-in user
    const myBooks = issued.filter(record => 
      record.userId === loggedInUserId && record.type === loggedInUserType
    );
    setData(myBooks);
    console.log('MyIssuedBooks: Books issued to me loaded:', myBooks);
  }, [loggedInUserId, loggedInUserType]);

  // Effect to load books when loggedInUserId or loggedInUserType changes
  useEffect(() => {
    fetchMyIssuedBooks();
  }, [fetchMyIssuedBooks]);

  const columns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (_, __, index) => index + 1,
      width: '5%',
      responsive: ['md']
    },
    // User ID and Type are implicit for this page, so no need to display
    { title: 'Book ID', dataIndex: 'bookId', key: 'bookId', width: '10%' },
    { title: 'Book Title', dataIndex: 'bookTitle', key: 'bookTitle', width: '25%' },
    { title: 'Book Author', dataIndex: 'bookAuthor', key: 'bookAuthor', width: '20%' },
    { title: 'Issue Date', dataIndex: 'issueDate', key: 'issueDate', width: '15%' },
    { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', width: '15%' }
  ];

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
          onClick={() => navigate(-1)} // Navigate back to student dashboard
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
        className="register-card"
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Typography.Title level={3} style={{ margin: 0, fontSize: '28px', color: '#333', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
              My Issued Books ({loggedInUserType})
            </Typography.Title>
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={fetchMyIssuedBooks}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Refresh My List
            </Button>
          </div>
        }
        style={{
          maxWidth: '100%',
          width: '1400px',
          margin: '60px auto 10px auto',
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }}
      >
        {data.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No books currently issued to you.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              If you have issued books, please click the "Refresh My List" button above.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={data}
            rowKey={(record, index) => `my-issued-${record.userId}-${record.bookId}-${record.issueDate}-${index}`}
            pagination={{ pageSize: 5 }}
            bordered
            className="dark-table-borders"
            style={{ marginTop: 0, borderRadius: '8px', overflow: 'hidden' }}
          />
        )}
      </Card>
    </div>
  );
}
