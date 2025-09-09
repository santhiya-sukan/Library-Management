// components/LogoutButton.jsx
import React from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/');
  };

  return (
    <Button danger onClick={handleLogout} style={{ position: 'absolute', top: 40, right: 70 }}>
      Logout
    </Button>
  );
}
