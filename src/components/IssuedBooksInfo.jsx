import React, { useEffect, useState, useCallback } from 'react';
import { Card, Table, Typography, Button, Space } from 'antd';
import { ReloadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton';
import '../styles/register.css'; // Using register.css for consistent styling

export default function IssuedBooksInfo() {
  const [studentIssuedData, setStudentIssuedData] = useState([]);
  const [facultyIssuedData, setFacultyIssuedData] = useState([]);
  const navigate = useNavigate();

  // Function to fetch and separate issued books from localStorage, memoized with useCallback
  const fetchIssuedBooks = useCallback(() => {
    console.log('IssuedBooksInfo: fetchIssuedBooks called.');
    const issued = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
    
    // Separate books based on user type
    const studentBooks = issued.filter(record => record.type === 'Student');
    const facultyBooks = issued.filter(record => record.type === 'Faculty');

    setStudentIssuedData(studentBooks);
    setFacultyIssuedData(facultyBooks);

    console.log('IssuedBooksInfo: Student issued books loaded:', studentBooks);
    console.log('IssuedBooksInfo: Faculty issued books loaded:', facultyBooks);
  }, []);

  // Effect to load issued books when the component mounts
  useEffect(() => {
    console.log('IssuedBooksInfo: useEffect triggered for initial load.');
    fetchIssuedBooks();
  }, [fetchIssuedBooks]);

  const commonColumns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (_, __, index) => index + 1,
      width: '5%',
      responsive: ['md']
    },
    { title: 'User ID', dataIndex: 'userId', key: 'userId', width: '10%' },
    { title: 'Book ID', dataIndex: 'bookId', key: 'bookId', width: '10%' },
    { title: 'Book Title', dataIndex: 'bookTitle', key: 'bookTitle', width: '20%' },
    { title: 'Book Author', dataIndex: 'bookAuthor', key: 'bookAuthor', width: '15%' },
    { title: 'Issue Date', dataIndex: 'issueDate', key: 'issueDate', width: '15%' },
    { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', width: '15%' }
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Typography.Title level={3} style={{ margin: 0, fontSize: '28px', color: '#333', fontWeight: 'bold', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
              Issued Books Information
            </Typography.Title>
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={fetchIssuedBooks}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Refresh All Lists
            </Button>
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
        {/* Student Issued Books Table */}
        <Typography.Title level={4} style={{ marginTop: '20px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
          Issued Books (Students)
        </Typography.Title>
        {studentIssuedData.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#888', border: '1px dashed #ddd', borderRadius: '8px', marginBottom: '30px' }}>
            <Typography.Paragraph>No books currently issued to students.</Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={commonColumns}
            dataSource={studentIssuedData}
            rowKey={(record, index) => `student-${record.userId}-${record.bookId}-${index}`} // More robust rowKey
            pagination={{ pageSize: 5 }}
            bordered
            className="dark-table-borders"
            style={{ marginTop: 0, borderRadius: '8px', overflow: 'hidden', marginBottom: '30px' }}
          />
        )}

        {/* Faculty Issued Books Table */}
        <Typography.Title level={4} style={{ marginTop: '20px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
          Issued Books (Faculty)
        </Typography.Title>
        {facultyIssuedData.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#888', border: '1px dashed #ddd', borderRadius: '8px' }}>
            <Typography.Paragraph>No books currently issued to faculty.</Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={commonColumns}
            dataSource={facultyIssuedData}
            rowKey={(record, index) => `faculty-${record.userId}-${record.bookId}-${index}`} // More robust rowKey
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
