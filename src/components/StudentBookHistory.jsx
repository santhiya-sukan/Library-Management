// components/StudentBookHistory.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Card, Button, Typography, Spin, Alert, Table, Space, message } from 'antd'; // Ensure Space and message are imported
import { useNavigate } from 'react-router-dom';
import { ArrowLeftOutlined, ReloadOutlined } from '@ant-design/icons';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton component exists
import '../styles/dashboard.css'; // For general layout and card styling
import '../styles/register.css'; // For consistent header styling

const { Title, Text } = Typography;

export default function StudentBookHistory() {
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
    if (userId && userType) {
      setLoggedInUserId(userId);
      setLoggedInUserType(userType);
      console.log('StudentBookHistory: Logged in as', userType, 'with ID:', userId);
    } else {
      // If user ID or type is not found, it implies the user is not logged in.
      // Display an error message and redirect to the student login page.
      message.error('User not logged in. Please log in to view your book history.');
      navigate('/login-student'); 
    }
  }, [navigate]); // navigate is a dependency to ensure useEffect runs if navigate function changes (rare, but good practice)

  // Column definitions for the "Currently Issued Books" table
  const issuedBooksColumns = [
    {
      title: 'S.No', // Serial number column
      key: 'serialNumber',
      render: (_, __, index) => index + 1, // Renders 1-based index
      width: '5%',
    },
    {
      title: 'Book Title',
      dataIndex: 'bookTitle', // Data field to display
      key: 'bookTitle',
    },
    {
      title: 'Author',
      dataIndex: 'bookAuthor', // Data field for author
      key: 'bookAuthor',
    },
    {
      title: 'Issue Date',
      dataIndex: 'issueDate', // Data field for issue date
      key: 'issueDate',
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate', // Data field for due date
      key: 'dueDate',
    },
  ];

  // Column definitions for the "Previously Returned Books" table
  const returnedBooksColumns = [
    {
      title: 'S.No', // Serial number column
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
      dataIndex: 'returnDate', // Data field for return date
      key: 'returnDate',
    },
  ];

  // useCallback memoizes the fetchData function to prevent unnecessary re-creations.
  // It will only be re-created if loggedInUserId or loggedInUserType changes.
  const fetchData = useCallback(async () => {
    // Only proceed with data fetching if user ID and type are available
    if (!loggedInUserId || !loggedInUserType) {
      setLoading(false); // If no user info, stop loading and return
      return; 
    }

    setLoading(true); // Set loading state to true before fetching
    setError(null);    // Clear any previous errors

    try {
      // Simulate a network request delay for a more realistic user experience
      await new Promise(resolve => setTimeout(resolve, 500)); 

      // Fetch all issued books from localStorage
      // Fallback to an empty array if 'issuedBooks' is not found in localStorage
      const allIssued = JSON.parse(localStorage.getItem('issuedBooks') || '[]');
      // Filter the issued books to only include those that match the logged-in user's ID and type
      const studentIssued = allIssued.filter(
        (book) => book.userId === loggedInUserId && book.type === loggedInUserType
      );
      setIssuedBooks(studentIssued); // Update state with filtered issued books

      // Fetch all returned books from localStorage
      // Fallback to an empty array if 'returnedBooks' is not found in localStorage
      const allReturned = JSON.parse(localStorage.getItem('returnedBooks') || '[]');
      // Filter the returned books to only include those that match the logged-in user's ID and type
      const studentReturned = allReturned.filter(
        (book) => book.userId === loggedInUserId && book.type === loggedInUserType
      );
      setReturnedBooks(studentReturned); // Update state with filtered returned books

    } catch (err) {
      // Catch and log any errors during the fetching process
      console.error('Error fetching book history from localStorage:', err);
      setError('Failed to load your book history. Please ensure data is available and correctly formatted in localStorage.');
    } finally {
      setLoading(false); // Set loading state to false after fetching completes (success or error)
    }
  }, [loggedInUserId, loggedInUserType]); // Dependencies for useCallback: fetchData will re-run if these change

  // Effect hook to trigger fetchData when the fetchData function itself changes (due to its dependencies)
  useEffect(() => {
    fetchData(); // Call fetchData
  }, [fetchData]); // fetchData is a dependency

  return (
    <div className="home-container">
      <div className="overlay-header" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '30px 20px'
      }}>
        {/* Back Button to navigate to the previous page */}
        <Button
          type="primary"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)} 
          style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
        >
          Back
        </Button>

        {/* Centered Main Title for the application header */}
        <Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
          GROWMINDZ LIBRARY
        </Title>
        {/* Logout Button component */}
        <div>
          <LogoutButton />
        </div>
      </div>
      
      {/* Main content card for displaying book history */}
      <Card
        title={
          // Dynamic card title showing "My Book History" and logged-in user's ID/Type
          <Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            My Book History ({loggedInUserType && loggedInUserId ? `${loggedInUserType} ID: ${loggedInUserId}` : 'Loading...'})
          </Title>
        }
        className="home-card" // Apply consistent styling class
        style={{
          maxWidth: '90%', // Responsive width
          width: '1000px', // Adjusted fixed width to accommodate two tables side-by-side (or stacked on small screens)
          margin: '60px auto 10px auto', // Centering the card horizontally
          borderRadius: '10px', // Rounded corners
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)' // Subtle shadow
        }}
      >
        {/* Conditional rendering based on loading, error, or data availability */}
        {loading ? (
          // Display a loading spinner and message while data is being fetched
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <Spin size="large" />
            <Text type="secondary" style={{ display: 'block', marginTop: '10px' }}>Loading your book history...</Text>
          </div>
        ) : error ? (
          // Display an error alert if an error occurred during fetching
          <Alert message="Error" description={error} type="error" showIcon />
        ) : (
          // If data is loaded and no errors, display the tables
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* Section for Currently Issued Books */}
            <Title level={4} style={{ marginTop: '20px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
              Currently Issued Books
            </Title>
            {issuedBooks.length > 0 ? (
              // Display the Ant Design Table if there are issued books
              <Table 
                columns={issuedBooksColumns} 
                dataSource={issuedBooks} 
                rowKey={(record, index) => `issued-${record.userId}-${record.bookId}-${index}`} // Unique key for each row
                pagination={{ pageSize: 5 }} // Enable pagination with 5 items per page
                scroll={{ x: 'max-content' }} // Allow horizontal scrolling for table content on smaller screens
                bordered // Add borders to the table cells
              />
            ) : (
              // Display an alert if no issued books are found for the user
              <Alert message="No Books Issued" description={`You currently have no books issued as ${loggedInUserType || 'this user'}.`} type="info" showIcon />
            )}

            {/* Section for Previously Returned Books */}
            <Title level={4} style={{ marginTop: '40px', marginBottom: '15px', textAlign: 'center', color: '#555' }}>
              Previously Returned Books
            </Title>
            {returnedBooks.length > 0 ? (
              // Display the Ant Design Table if there are returned books
              <Table 
                columns={returnedBooksColumns} 
                dataSource={returnedBooks} 
                rowKey={(record, index) => `returned-${record.userId}-${record.bookId}-${index}`} // Unique key for each row
                pagination={{ pageSize: 5 }}
                scroll={{ x: 'max-content' }}
                bordered
              />
            ) : (
              // Display an alert if no returned books are found for the user
              <Alert message="No Books Returned" description={`You have not returned any books yet as ${loggedInUserType || 'this user'}.`} type="info" showIcon />
            )}
            {/* Button to manually refresh book history */}
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={fetchData} // Trigger fetchData on click
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff', marginTop: '20px' }}
            >
              Refresh Book History
            </Button>
          </Space>
        )}
      </Card>
    </div>
  );
}
