import React, { useEffect, useState, useCallback } from 'react';
import { Table, Card, Typography, Button, Space, Popconfirm, message, Input } from 'antd';
import { ReloadOutlined, EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists
import '../styles/register.css'; // Using the same CSS for consistent styling

export default function FacultyList() {
  const [faculty, setFaculty] = useState([]);
  const [editingKey, setEditingKey] = useState(''); // State to track which row is being edited
  const [editedData, setEditedData] = useState({}); // State to hold edited form data
  const navigate = useNavigate();

  // Function to fetch faculty from localStorage, memoized with useCallback
  const fetchFacultyFromLocalStorage = useCallback(() => {
    console.log('FacultyList: fetchFacultyFromLocalStorage called.');
    const storedFacultyJson = localStorage.getItem('registeredFaculty');
    console.log('FacultyList: Raw storedFaculty from localStorage (before parse):', storedFacultyJson);

    let parsedFaculty = [];
    try {
      parsedFaculty = JSON.parse(storedFacultyJson || '[]');
    } catch (error) {
      console.error('FacultyList: Error parsing localStorage data:', error);
      localStorage.removeItem('registeredFaculty');
      message.error('Corrupted faculty data found. Cleared local storage. Please refresh.');
      console.log('FacultyList: Cleared potentially corrupted localStorage data for "registeredFaculty".');
    }

    setFaculty(parsedFaculty);
    console.log('FacultyList: Faculty loaded into state:', parsedFaculty);
    setEditingKey(''); // Reset editing state on fresh load
  }, []);

  // Effect to load faculty when the component mounts
  useEffect(() => {
    console.log('FacultyList: useEffect triggered for initial load.');
    fetchFacultyFromLocalStorage();
  }, [fetchFacultyFromLocalStorage]);

  // Handler for deleting a faculty member
  const handleDelete = (gmail) => {
    const updatedFaculty = faculty.filter(member => member.gmail !== gmail);
    localStorage.setItem('registeredFaculty', JSON.stringify(updatedFaculty));
    setFaculty(updatedFaculty);
    message.success('Faculty deleted successfully!');
    console.log(`Faculty with gmail: ${gmail} deleted.`);
  };

  // Handler for starting edit mode
  const handleEdit = (record) => {
    setEditingKey(record.gmail);
    setEditedData({ ...record }); // Copy record data to editedData state
    console.log('FacultyList: Starting edit for:', record);
  };

  // Handler for cancelling edit mode
  const handleCancelEdit = () => {
    setEditingKey('');
    setEditedData({});
    console.log('FacultyList: Edit cancelled.');
  };

  // Handler for saving (updating) a faculty member
  const handleSave = () => {
    try {
      const updatedFaculty = faculty.map(member =>
        member.gmail === editingKey ? { ...editedData } : member
      );
      localStorage.setItem('registeredFaculty', JSON.stringify(updatedFaculty));
      setFaculty(updatedFaculty);
      setEditingKey(''); // Exit edit mode
      message.success('Faculty updated successfully!');
      console.log('FacultyList: Faculty updated:', editedData);
    } catch (error) {
      message.error('Failed to update faculty: ' + error.message);
      console.error('FacultyList: Error saving update:', error);
    }
  };

  // Handler for changing input values in edit mode
  const handleChange = (e, fieldName) => {
    setEditedData(prevData => ({
      ...prevData,
      [fieldName]: e.target.value
    }));
  };

  // Helper to check if a row is in editing mode
  const isEditing = (record) => record.gmail === editingKey;

  const columns = [
    {
      title: 'S.No',
      key: 'serialNumber',
      render: (text, record, index) => index + 1,
      width: '5%',
      responsive: ['md']
    },
    {
      title: 'Faculty ID', dataIndex: 'id', key: 'id', width: '8%', responsive: ['md'],
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.id} onChange={(e) => handleChange(e, 'id')} />
      ) : text,
    },
    {
      title: 'Full Name', dataIndex: 'fullName', key: 'fullName', width: '15%',
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.fullName} onChange={(e) => handleChange(e, 'fullName')} />
      ) : text,
    },
    {
      title: 'Gmail', dataIndex: 'gmail', key: 'gmail', width: '18%',
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.gmail} onChange={(e) => handleChange(e, 'gmail')} />
      ) : text,
    },
    {
      title: 'Phone Number', dataIndex: 'phone', key: 'phone', width: '12%', responsive: ['lg'],
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.phone} onChange={(e) => handleChange(e, 'phone')} />
      ) : text,
    },
    {
      title: 'Password',
      dataIndex: 'password',
      key: 'password',
      width: '10%',
      responsive: ['lg'],
      render: (text, record) => isEditing(record) ? (
        <Input.Password value={editedData.password} onChange={(e) => handleChange(e, 'password')} />
      ) : (
        <span style={{ fontFamily: 'monospace' }}>{'*'.repeat(text ? text.length : 0)}</span>
      ),
    },
    {
      title: 'Address', dataIndex: 'address', key: 'address', width: '16%', responsive: ['lg'],
      render: (text, record) => isEditing(record) ? (
        <Input.TextArea value={editedData.address} onChange={(e) => handleChange(e, 'address')} autoSize />
      ) : text,
    },
    {
      title: 'Department', dataIndex: 'department', key: 'department', width: '10%', responsive: ['md'], // New Department column
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.department} onChange={(e) => handleChange(e, 'department')} />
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
              title="Are you sure to delete this faculty member?"
              onConfirm={() => handleDelete(record.gmail)}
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
          onClick={() => navigate(-1)}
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div style={{ flexGrow: 1, textAlign: 'center' }}>
              <Typography.Title
                level={3}
                style={{
                  margin: 0,
                  fontSize: '28px',
                  color: '#333',
                  fontWeight: 'bold',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                }}
              >
                Registered Faculty
              </Typography.Title>
            </div>
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={fetchFacultyFromLocalStorage}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Refresh List
            </Button>
          </div>
        }
        style={{
          maxWidth: '100%',
          width: '1400px', // Set to match UserList's width
          margin: '60px auto 10px auto', // Consistent vertical margin
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }}
      >
        {faculty.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No registered faculty found.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              If you recently added faculty, please click the "Refresh List" button above.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            dataSource={faculty}
            columns={columns}
            rowKey="gmail" // Using gmail as rowKey for uniqueness
            pagination={{ pageSize: 5 }}
            bordered
            className="dark-table-borders" // Apply custom border styles
            style={{
              marginTop: '20px',
              borderRadius: '8px',
              overflow: 'hidden'
            }}
          />
        )}
      </Card>
    </div>
  );
}
