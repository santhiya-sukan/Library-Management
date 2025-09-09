import React, { useState, useEffect, useCallback } from 'react'; // Added useCallback
import { Card, Input, Table, Typography, Button, Space } from 'antd'; // Added Button, Space
import { ArrowLeftOutlined } from '@ant-design/icons'; // Added ArrowLeftOutlined
import { useNavigate } from 'react-router-dom'; // Added useNavigate
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists
import '../styles/register.css'; // Using register.css for consistent styling (includes dark-table-borders, register-container, register-card, overlay-header)

export default function SearchBooks() {
  const [books, setBooks] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // State to hold search input value
  const navigate = useNavigate();

  // Function to fetch books from localStorage, memoized with useCallback
  const fetchBooksFromLocalStorage = useCallback(() => {
    console.log('SearchBooks: fetchBooksFromLocalStorage called.');
    const storedBooksJson = localStorage.getItem('books');
    console.log('SearchBooks: Raw storedBooks from localStorage (before parse):', storedBooksJson);

    let parsedBooks = [];
    try {
      parsedBooks = JSON.parse(storedBooksJson || '[]');
    } catch (error) {
      console.error('SearchBooks: Error parsing localStorage data:', error);
      localStorage.removeItem('books');
      console.log('SearchBooks: Cleared potentially corrupted localStorage data for "books".');
    }
    setBooks(parsedBooks);
    // Apply initial filter if there's a search term when data loads
    const initialFiltered = parsedBooks.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchTerm.toLowerCase()) // Also search by ISBN
    );
    setFiltered(initialFiltered);
    console.log('SearchBooks: Books loaded and filtered:', initialFiltered);
  }, [searchTerm]); // Re-run if searchTerm changes

  useEffect(() => {
    console.log('SearchBooks: useEffect triggered for initial load.');
    fetchBooksFromLocalStorage();
  }, [fetchBooksFromLocalStorage]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value); // Update search term state

    // Filter immediately based on the current books in state
    const result = books.filter(book =>
      book.title.toLowerCase().includes(value) ||
      book.author.toLowerCase().includes(value) ||
      book.genre.toLowerCase().includes(value) ||
      book.isbn.toLowerCase().includes(value) // Also search by ISBN
    );
    setFiltered(result);
  };

  const columns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (text, record, index) => index + 1,
      width: '4%',
      responsive: ['md']
    },
    { title: 'Book ID', dataIndex: 'bookId', key: 'bookId', width: '8%', responsive: ['md'] },
    { title: 'Title', dataIndex: 'title', key: 'title', width: '16%' },
    { title: 'Author', dataIndex: 'author', key: 'author', width: '13%' },
    { title: 'ISBN', dataIndex: 'isbn', key: 'isbn', width: '10%', responsive: ['lg'] },
    { title: 'Publisher', dataIndex: 'publisher', key: 'publisher', width: '9%', responsive: ['lg'] },
    { title: 'Published Year', dataIndex: 'year', key: 'year', width: '7%', responsive: ['md'] },
    { title: 'Genre', dataIndex: 'genre', key: 'genre', width: '9%', responsive: ['lg'] },
    { title: 'Quantity', dataIndex: 'quantity', key: 'quantity', width: '7%', responsive: ['md'] } // Added Quantity column
  ];

  return (
    <div className="register-container"> {/* Using register-container for consistent background/centering */}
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
          onClick={() => navigate(-1)} // Navigate back to the previous page (Admin Dashboard or Student/Faculty Dashboard)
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
        className="register-card" // Using register-card for consistent styling
        title={
          <Typography.Title level={2} style={{ fontSize: '32px', color: '#00bcd4', margin: 0 }}>
            Search Books
          </Typography.Title>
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
        <Input
          placeholder="Search by title, author, genre, or ISBN"
          onChange={handleSearch}
          style={{ marginBottom: 16, width: '100%' }} // Ensured full width
          value={searchTerm} // Controlled component
        />
        
        {filtered.length === 0 && books.length > 0 && searchTerm !== '' ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No books found matching your search criteria.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              Please try a different search term.
            </Typography.Paragraph>
          </div>
        ) : filtered.length === 0 && books.length === 0 && searchTerm === '' ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No books currently available in the library.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            columns={columns}
            dataSource={filtered} // Use filtered data for the table
            rowKey="bookId"
            pagination={{ pageSize: 5 }} // Added pagination
            bordered
            className="dark-table-borders" // Apply custom border styles
            style={{ marginTop: 0, borderRadius: '8px', overflow: 'hidden' }}
          />
        )}
      </Card>
    </div>
  );
}
