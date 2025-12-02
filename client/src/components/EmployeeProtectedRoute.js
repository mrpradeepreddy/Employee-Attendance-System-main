import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const EmployeeProtectedRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  // Wait for auth state to be determined
  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Wait for user data to load
  if (!user) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  }

  if (user.role !== 'employee') {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default EmployeeProtectedRoute;


