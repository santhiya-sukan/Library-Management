import React, { useEffect, useState, useCallback } from 'react';
import { Card, Table, Typography, Button, Space, Popconfirm, message } from 'antd'; // Added Popconfirm, message
import { ReloadOutlined, ArrowLeftOutlined, DeleteOutlined } from '@ant-design/icons'; // Added DeleteOutlined
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css'; // Using register.css for consistent styling (includes dark-table-borders, register-container, register-card, overlay-header)

export default function ReturnedBooksStudent() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // Function to fetch returned books from localStorage for students, memoized with useCallback
  const fetchStudentReturnedBooks = useCallback(() => {
    console.log('ReturnedBooksStudent: fetchStudentReturnedBooks called.');
    const returned = JSON.parse(localStorage.getItem('returnedBooks') || '[]'); // Assuming 'returnedBooks' stores all returns

    // Filter for student returns
    const studentReturns = returned.filter(record => record.type === 'Student');
    setData(studentReturns);
    console.log('ReturnedBooksStudent: Student returned books loaded:', studentReturns);
  }, []);

  // Effect to load returned books when the component mounts
  useEffect(() => {
    console.log('ReturnedBooksStudent: useEffect triggered for initial load.');
    fetchStudentReturnedBooks();
  }, [fetchStudentReturnedBooks]);

  // Handler for deleting a single returned book record
  const handleDelete = (recordToDelete) => {
    console.log('ReturnedBooksStudent: Attempting to delete record:', recordToDelete);
    const allReturns = JSON.parse(localStorage.getItem('returnedBooks') || '[]');
    // Filter out the specific record using a combination of identifiers
    const updatedReturns = allReturns.filter(record => 
      !(record.userId === recordToDelete.userId && 
        record.bookId === recordToDelete.bookId && 
        record.issueDate === recordToDelete.issueDate && // Use issueDate for uniqueness
        record.returnedDate === recordToDelete.returnedDate && // Use returnedDate for uniqueness
        record.type === recordToDelete.type)
    );
    localStorage.setItem('returnedBooks', JSON.stringify(updatedReturns));
    message.success('Returned book record deleted successfully!');
    console.log('ReturnedBooksStudent: Single record deleted and localStorage updated.');
    fetchStudentReturnedBooks(); // Refresh the displayed list
  };

  // Handler for deleting all student returned book records
  const handleDeleteAll = () => {
    console.log('ReturnedBooksStudent: Attempting to delete all student returned records.');
    const allReturns = JSON.parse(localStorage.getItem('returnedBooks') || '[]');
    // Keep only non-student returns
    const remainingReturns = allReturns.filter(record => record.type !== 'Student');
    localStorage.setItem('returnedBooks', JSON.stringify(remainingReturns));
    message.success('All student returned book records deleted successfully!');
    console.log('ReturnedBooksStudent: All student records deleted and localStorage updated.');
    fetchStudentReturnedBooks(); // Refresh the displayed list
  };

  const columns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (_, __, index) => index + 1,
      width: '5%',
      responsive: ['md']
    },
    { title: 'Student ID', dataIndex: 'userId', key: 'userId', width: '10%' },
    { title: 'Book ID', dataIndex: 'bookId', key: 'bookId', width: '10%' },
    { title: 'Book Title', dataIndex: 'bookTitle', key: 'bookTitle', width: '20%' }, // Assuming this data is stored during issue/return
    { title: 'Book Author', dataIndex: 'bookAuthor', key: 'bookAuthor', width: '15%' }, // Assuming this data is stored
    { title: 'Issue Date', dataIndex: 'issueDate', key: 'issueDate', width: '10%' },
    { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', width: '10%' },
    { title: 'Returned Date', dataIndex: 'returnedDate', key: 'returnedDate', width: '10%' },
    {
      title: 'Actions',
      key: 'actions',
      width: '8%',
      render: (text, record) => (
        <Popconfirm
          title="Are you sure to delete this returned book record?"
          onConfirm={() => handleDelete(record)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="primary" icon={<DeleteOutlined />} size="small" danger>
            Delete
          </Button>
        </Popconfirm>
      ),
    }
  ];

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
          onClick={() => navigate(-1)} // Navigate back to ReturnedBooksDashboard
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Typography.Title level={3} style={{ margin: 0, fontSize: '28px', color: '#333', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
              Student Returned Books
            </Typography.Title>
            <Space>
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={fetchStudentReturnedBooks}
                style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
              >
                Refresh List
              </Button>
              <Popconfirm
                title="Are you sure you want to delete ALL student returned book records?"
                onConfirm={handleDeleteAll}
                okText="Yes"
                cancelText="No"
              >
                <Button
                  type="primary"
                  icon={<DeleteOutlined />}
                  danger // Makes the button red
                  style={{ backgroundColor: '#dc3545', borderColor: '#dc3545' }} // Explicit red color
                >
                  Delete All
                </Button>
              </Popconfirm>
            </Space>
          </div>
        }
        style={{
          maxWidth: '100%',
          width: '1400px', // Consistent width with other list pages
          margin: '60px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }}
      >
        {data.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No returned books found for students.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              If books have been returned, please click the "Refresh List" button above.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={data}
            rowKey={(record, index) => `student-return-${record.userId}-${record.bookId}-${record.issueDate}-${index}`} // More robust rowKey for unique identification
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
