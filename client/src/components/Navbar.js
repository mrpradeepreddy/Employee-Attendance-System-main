import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import './Navbar.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isManager = user?.role === 'manager';

  const getProfileEmoji = () => {
    if (user?.role === 'manager') return '🧑‍💼';
    if (user?.role === 'employee') return '👩‍💻';
    return '🙂';
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-brand">
          <Link to={isManager ? '/manager/dashboard' : '/employee/dashboard'}>
            Attendance System
          </Link>
        </div>
        <div className="navbar-links">
          {isManager ? (
            <>
              <Link to="/manager/dashboard">Dashboard</Link>
              <Link to="/manager/attendance">All Attendance</Link>
              <Link to="/manager/calendar">Calendar</Link>
              <Link to="/manager/summary">Team Summary</Link>
              <Link to="/manager/reports">Reports</Link>
            </>
          ) : (
            <>
              <Link to="/employee/dashboard">Dashboard</Link>
              <Link to="/employee/attendance">Mark Attendance</Link>
              <Link to="/employee/history">History</Link>
              <Link to="/employee/profile">Profile</Link>
            </>
          )}
          <div className="profile-wrapper" ref={profileRef}>
            <button
              className="profile-button"
              onClick={() => setShowProfile((prev) => !prev)}
              type="button"
            >
              <span className="profile-emoji" role="img" aria-label="profile avatar">
                {getProfileEmoji()}
              </span>
              <div className="profile-meta">
                <span className="profile-name">{user?.name || 'User'}</span>
                <span className="profile-role">{(user?.role || '').toUpperCase()}</span>
              </div>
              <span className={`chevron ${showProfile ? 'open' : ''}`}>&#9662;</span>
            </button>
            {showProfile && (
              <div className="profile-dropdown">
                <div className="profile-details">
                  <div className="detail-row">
                    <span className="detail-label">Name</span>
                    <span className="detail-value">{user?.name || 'N/A'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Role</span>
                    <span className="detail-value">{user?.role || 'N/A'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{user?.email || 'N/A'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Employee ID</span>
                    <span className="detail-value">{user?.employeeId || 'N/A'}</span>
                  </div>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm logout-inline">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

