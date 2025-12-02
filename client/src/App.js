import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from './store/slices/authSlice';
import PrivateRoute from './components/PrivateRoute';
import EmployeeProtectedRoute from './components/EmployeeProtectedRoute';
import ManagerProtectedRoute from './components/ManagerProtectedRoute';
import AppLayout from './components/layout/AppLayout';

// Employee Pages
import EmployeeLogin from './pages/employee/Login';
import EmployeeRegister from './pages/employee/Register';
import EmployeeDashboard from './pages/employee/Dashboard';
import MarkAttendance from './pages/employee/MarkAttendance';
import AttendanceHistory from './pages/employee/AttendanceHistory';
import Profile from './pages/employee/Profile';

// Manager Pages
import ManagerLogin from './pages/manager/Login';
import ManagerDashboard from './pages/manager/Dashboard';
import AllAttendance from './pages/manager/AllAttendance';
import TeamCalendar from './pages/manager/TeamCalendar';
import Reports from './pages/manager/Reports';
import TeamSummary from './pages/manager/TeamSummary';
import Unauthorized from './pages/Unauthorized';
import Settings from './pages/Settings';

import './App.css';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(getCurrentUser());
    }
  }, [dispatch]);

  return (
    <div className="App">
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to={user?.role === 'manager' ? '/manager/dashboard' : '/employee/dashboard'} />
            ) : (
              <EmployeeLogin />
            )
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/employee/dashboard" />
            ) : (
              <EmployeeRegister />
            )
          }
        />
        <Route
          path="/manager/login"
          element={
            isAuthenticated && user?.role === 'manager' ? (
              <Navigate to="/manager/dashboard" />
            ) : (
              <ManagerLogin />
            )
          }
        />

        {/* Employee Routes */}
        <Route
          path="/employee/dashboard"
          element={
            <EmployeeProtectedRoute>
              <AppLayout>
                <EmployeeDashboard />
              </AppLayout>
            </EmployeeProtectedRoute>
          }
        />
        <Route
          path="/employee/attendance"
          element={
            <EmployeeProtectedRoute>
              <AppLayout>
                <MarkAttendance />
              </AppLayout>
            </EmployeeProtectedRoute>
          }
        />
        <Route
          path="/employee/history"
          element={
            <EmployeeProtectedRoute>
              <AppLayout>
                <AttendanceHistory />
              </AppLayout>
            </EmployeeProtectedRoute>
          }
        />
        <Route
          path="/employee/profile"
          element={
            <EmployeeProtectedRoute>
              <AppLayout>
                <Profile />
              </AppLayout>
            </EmployeeProtectedRoute>
          }
        />

        {/* Manager Routes */}
        <Route
          path="/manager/dashboard"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <ManagerDashboard />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />
        <Route
          path="/manager/attendance"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <AllAttendance />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />
        <Route
          path="/manager/calendar"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <TeamCalendar />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />
        <Route
          path="/manager/reports"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <Reports />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />
        <Route
          path="/manager/summary"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <TeamSummary />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ManagerProtectedRoute>
              <AppLayout>
                <Settings />
              </AppLayout>
            </ManagerProtectedRoute>
          }
        />

        {/* Unauthorized Route */}
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Default Route */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to={user?.role === 'manager' ? '/manager/dashboard' : '/employee/dashboard'} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default App;

