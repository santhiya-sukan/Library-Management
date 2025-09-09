import React, { useEffect, useState, useCallback } from 'react';
import { Table, Card, Typography, Button, Space, Popconfirm, message, Input } from 'antd';
import { ReloadOutlined, EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import LogoutButton from './LogoutButton'; // Assuming LogoutButton exists in the same components folder
import '../styles/register.css'; // Assuming this CSS file is for common styles

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [editingKey, setEditingKey] = useState(''); // State to track which row is being edited
  const [editedData, setEditedData] = useState({}); // State to hold edited form data
  const navigate = useNavigate(); // Initialize navigate hook

  // Function to fetch users from localStorage, memoized with useCallback
  const fetchUsersFromLocalStorage = useCallback(() => {
    console.log('UserList: fetchUsersFromLocalStorage called.');
    const storedUsersJson = localStorage.getItem('registeredUsers');
    console.log('UserList: Raw storedUsers from localStorage (before parse):', storedUsersJson);

    let parsedUsers = [];
    try {
      parsedUsers = JSON.parse(storedUsersJson || '[]');
    } catch (error) {
      console.error('UserList: Error parsing localStorage data:', error);
      localStorage.removeItem('registeredUsers');
      message.error('Corrupted user data found. Cleared local storage. Please refresh.');
      console.log('UserList: Cleared potentially corrupted localStorage data for "registeredUsers".');
    }

    setUsers(parsedUsers);
    console.log('UserList: Users loaded into state:', parsedUsers);
    setEditingKey(''); // Reset editing state on fresh load
  }, []);

  // Effect to load users when the component mounts
  useEffect(() => {
    console.log('UserList: useEffect triggered for initial load.');
    fetchUsersFromLocalStorage();
  }, [fetchUsersFromLocalStorage]);

  // Handler for deleting a user
  const handleDelete = (gmail) => {
    const updatedUsers = users.filter(user => user.gmail !== gmail);
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    message.success('User deleted successfully!');
    console.log(`User with gmail: ${gmail} deleted.`);
  };

  // Handler for starting edit mode
  const handleEdit = (record) => {
    setEditingKey(record.gmail);
    setEditedData({ ...record }); // Copy record data to editedData state
    console.log('UserList: Starting edit for:', record);
  };

  // Handler for cancelling edit mode
  const handleCancelEdit = () => {
    setEditingKey('');
    setEditedData({});
    console.log('UserList: Edit cancelled.');
  };

  // Handler for saving (updating) a user
  const handleSave = () => {
    try {
      const updatedUsers = users.map(user =>
        user.gmail === editingKey ? { ...editedData } : user
      );
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      setEditingKey(''); // Exit edit mode
      message.success('User updated successfully!');
      console.log('UserList: User updated:', editedData);
    } catch (error) {
      message.error('Failed to update user: ' + error.message);
      console.error('UserList: Error saving update:', error);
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
      render: (text, record, index) => index + 1, // Simple serial number
      width: '5%',
      responsive: ['md']
    },
    {
      title: 'ID', dataIndex: 'id', key: 'id', width: '8%', responsive: ['md'],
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
      title: 'Phone', dataIndex: 'phone', key: 'phone', width: '12%', responsive: ['lg'],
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
        // Mask password for display
        <span style={{ fontFamily: 'monospace' }}>{'*'.repeat(text ? text.length : 0)}</span>
      ),
    },
    {
      title: 'Branch', dataIndex: 'branch', key: 'branch', width: '8%', responsive: ['md'],
      render: (text, record) => isEditing(record) ? (
        <Input value={editedData.branch} onChange={(e) => handleChange(e, 'branch')} />
      ) : text,
    },
    {
      title: 'Address', dataIndex: 'address', key: 'address', width: '16%', responsive: ['lg'],
      render: (text, record) => isEditing(record) ? (
        <Input.TextArea value={editedData.address} onChange={(e) => handleChange(e, 'address')} autoSize />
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
              disabled={editingKey !== ''} // Disable if another row is being edited
            >
              Edit
            </Button>
            <Popconfirm
              title="Are you sure to delete this user?"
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
    <div className="register-container">
      <div className="overlay-header">
        {/* Adjusted header layout for Back and Logout buttons on the left */}
        <div style={{ display: 'flex', alignItems: 'center', width: '100%', padding: '0 20px' }}>
          <Space size="middle"> {/* Group Back and Logout buttons */}
            <Button
              type="primary"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)} // Navigate back to the previous page
              style={{ backgroundColor: '#007bff', borderColor: '#007bff' }}
            >
              Back
            </Button>
            <LogoutButton /> {/* Moved LogoutButton here, next to Back */}
          </Space>

          <Typography.Title level={2} style={{ color: 'white', margin: '0 auto', flexGrow: 1, textAlign: 'center' }}>
            GROWMINDZ LIBRARY
          </Typography.Title>
          {/* An empty div to help balance the flex layout if necessary */}
          <div style={{ width: 'auto', visibility: 'hidden' }}>
            <Button style={{ visibility: 'hidden' }}></Button> {/* Invisible placeholder to help align title */}
          </div>
        </div>
      </div>

      <Card
        className="register-card"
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
                Registered Users
              </Typography.Title>
            </div>
            <Button
              type="primary"
              icon={<ReloadOutlined />}
              onClick={fetchUsersFromLocalStorage}
              style={{ backgroundColor: '#1890ff', borderColor: '#1890ff' }}
            >
              Refresh List
            </Button>
          </div>
        }
        style={{
          maxWidth: '100%',
          width: '1400px',
          margin: '60px auto 10px auto', // Main container vertical position
          borderRadius: '10px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
        }}
        bodyStyle={{ padding: '0 24px 16px' }}
      >
        {users.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
            <Typography.Paragraph style={{ fontSize: '16px' }}>
              No registered users found.
            </Typography.Paragraph>
            <Typography.Paragraph style={{ fontSize: '14px', marginTop: '10px' }}>
              If you recently added users, please click the "Refresh List" button above.
            </Typography.Paragraph>
          </div>
        ) : (
          <Table
            dataSource={users}
            columns={columns}
            rowKey="gmail"
            pagination={{ pageSize: 5 }}
            bordered
            className="dark-table-borders"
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
