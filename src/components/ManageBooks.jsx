import React, { useState, useEffect, useCallback } from 'react';
import { Card, Button, Table, Typography, message, Space, Popconfirm, Input, InputNumber } from 'antd'; // Added InputNumber
import { ReloadOutlined, EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined, ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists
import '../styles/register.css'; // Using the same CSS for consistent styling

export default function ManageBooksList() { // Renamed component
  const [books, setBooks] = useState([]);
  const [editingKey, setEditingKey] = useState('');
  const [editedData, setEditedData] = useState({});
  const navigate = useNavigate();

  // Function to fetch books from localStorage, memoized with useCallback
  const fetchBooksFromLocalStorage = useCallback(() => {
    console.log('ManageBooksList: fetchBooksFromLocalStorage called.');
    const storedBooksJson = localStorage.getItem('books');
    console.log('ManageBooksList: Raw storedBooks from localStorage (before parse):', storedBooksJson);

    let parsedBooks = [];
    try {
      parsedBooks = JSON.parse(storedBooksJson || '[]');
    } catch (error) {
      console.error('ManageBooksList: Error parsing localStorage data:', error);
      localStorage.removeItem('books');
      message.error('Corrupted book data found. Cleared local storage. Please refresh.');
      console.log('ManageBooksList: Cleared potentially corrupted localStorage data for "books".');
    }

    setBooks(parsedBooks);
    console.log('ManageBooksList: Books loaded into state:', parsedBooks);
    setEditingKey(''); // Reset editing state on fresh load
  }, []);

  // Effect to load books when the component mounts
  useEffect(() => {
    console.log('ManageBooksList: useEffect triggered for initial load.');
    fetchBooksFromLocalStorage();
  }, [fetchBooksFromLocalStorage]);

  // Handler for deleting a book
  const handleDelete = (bookId) => {
    const updatedBooks = books.filter(book => book.bookId !== bookId);
    localStorage.setItem('books', JSON.stringify(updatedBooks));
    setBooks(updatedBooks);
    message.success('Book deleted successfully!');
    console.log(`Book with ID: ${bookId} deleted.`);
  };

  // Handler for starting edit mode
  const handleEdit = (record) => {
    setEditingKey(record.bookId);
    setEditedData({ ...record });
    console.log('ManageBooksList: Starting edit for:', record);
  };

  // Handler for cancelling edit mode
  const handleCancelEdit = () => {
    setEditingKey('');
    setEditedData({});
    console.log('ManageBooksList: Edit cancelled.');
  };

  // Handler for saving (updating) a book
  const handleSave = () => {
    try {
      const updatedBooks = books.map(book =>
        book.bookId === editingKey ? { ...editedData } : book
      );
      localStorage.setItem('books', JSON.stringify(updatedBooks));
      setBooks(updatedBooks);
      setEditingKey(''); // Exit edit mode
      message.success('Book updated successfully!');
      console.log('ManageBooksList: Book updated:', editedData);
    } catch (error) {
      message.error('Failed to update book: ' + error.message);
      console.error('ManageBooksList: Error saving update:', error);
    }
  };

  // Handler for changing input values in edit mode
  const handleChange = (e, fieldName) => {
    // For InputNumber, e is directly the value, not an event object
    const value = fieldName === 'quantity' ? e : e.target.value;
    setEditedData(prevData => ({
      ...prevData,
      [fieldName]: value
    }));
  };

  // Helper to check if a row is in editing mode
  const isEditing = (record) => record.bookId === editingKey;

  const columns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (text, record, index) => index + 1,
      width: '4%', // Adjusted width
      responsive: ['md']
    },
    {
      title: 'Book ID', dataIndex: 'bookId', key: 'bookId', width: '8%', responsive: ['md'], // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.bookId} onChange={(e) => handleChange(e, 'bookId')} />
      ) : text,
    },
    {
      title: 'Title', dataIndex: 'title', key: 'title', width: '16%', // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.title} onChange={(e) => handleChange(e, 'title')} />
      ) : text,
    },
    {
      title: 'Author', dataIndex: 'author', key: 'author', width: '13%', // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.author} onChange={(e) => handleChange(e, 'author')} />
      ) : text,
    },
    {
      title: 'ISBN', dataIndex: 'isbn', key: 'isbn', width: '10%', responsive: ['lg'], // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.isbn} onChange={(e) => handleChange(e, 'isbn')} />
      ) : text,
    },
    {
      title: 'Publisher', dataIndex: 'publisher', key: 'publisher', width: '9%', responsive: ['lg'], // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.publisher} onChange={(e) => handleChange(e, 'publisher')} />
      ) : text,
    },
    {
      title: 'Published Year', dataIndex: 'year', key: 'year', width: '7%', responsive: ['md'], // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.year} onChange={(e) => handleChange(e, 'year')} />
      ) : text,
    },
    {
      title: 'Genre', dataIndex: 'genre', key: 'genre', width: '9%', responsive: ['lg'], // Adjusted width
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.genre} onChange={(e) => handleChange(e, 'genre')} />
      ) : text,
    },
    {
      title: 'Quantity', dataIndex: 'quantity', key: 'quantity', width: '7%', responsive: ['md'], // New Quantity column
      render: (text, record) => isEditing(record) ? (
        <InputNumber min={0} value={editedData.quantity} onChange={(value) => handleChange(value, 'quantity')} style={{ width: '100%' }} />
      ) : text,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: '8%',
      render: (text, record) => {
        const editable = isEditing(record);
        return editable ? (
          <Space>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSave}
              size="small"
              style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            >
              Save
            </Button>
            <Popconfirm title="Sure to cancel?" onConfirm={handleCancelEdit}>
              <Button icon={<CloseOutlined />} size="small" danger>
                Cancel
              </Button>
            </Popconfirm>
          </Space>
        ) : (
          <Space>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              size="small"
              disabled={editingKey !== ''}
            >
              Edit
            </Button>
            <Popconfirm
              title="Are you sure to delete this book?"
              onConfirm={() => handleDelete(record.bookId)}
              okText="Yes"
              cancelText="No"
            >
              <Button type="primary" icon={<DeleteOutlined />} size="small" danger>
                Delete
              </Button>
            </Popconfirm>
          </Space>
        );
      },
    },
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
          onClick={() => navigate('/admin')} // Changed navigation to Admin Dashboard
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
              Current Books
            </Typography.Title>
            <Space>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => navigate('/add-book')}
                style={{ backgroundColor: '#28a745', borderColor: '#28a745' }}
              >
                Add New Book
              </Button>
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={fetchBooksFromLocalStorage}
                style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
              >
                Refresh List
              </Button>
            </Space>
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
        {books.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No books found.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              Click "Add New Book" to add books or "Refresh List" if you recently added books.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={books}
            rowKey="bookId"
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
