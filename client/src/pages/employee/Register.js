import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserCircle2,
  Building2,
  ChevronDown,
  BadgeCheck,
} from 'lucide-react';
import { register, clearError } from '../../store/slices/authSlice';
import './Auth.css';

const EmployeeRegister = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user, loading, error } = useSelector((state) => state.auth);

  const [values, setValues] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    role: '',
    department: '',
    agree: false,
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'manager') {
        navigate('/manager/dashboard');
      } else {
        navigate('/employee/dashboard');
      }
    }
    return () => {
      dispatch(clearError());
    };
  }, [isAuthenticated, user, navigate, dispatch]);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  };

  const validate = (fieldValues = values) => {
    const temp = { ...errors };

    if ('name' in fieldValues) {
      if (!fieldValues.name.trim()) temp.name = 'Full name is required';
      else delete temp.name;
    }

    if ('email' in fieldValues) {
      if (!fieldValues.email.trim()) temp.email = 'Email is required';
      else if (!validateEmail(fieldValues.email)) temp.email = 'Enter a valid email';
      else delete temp.email;
    }

    if ('password' in fieldValues) {
      if (!fieldValues.password) temp.password = 'Password is required';
      else if (fieldValues.password.length < 6) temp.password = 'Use at least 6 characters';
      else delete temp.password;
    }

    if ('role' in fieldValues) {
      if (!fieldValues.role) temp.role = 'Please select a role';
      else delete temp.role;
    }

    if ('agree' in fieldValues) {
      if (!fieldValues.agree) temp.agree = 'You must agree before continuing';
      else delete temp.agree;
    }

    setErrors(temp);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    const updated = { ...values, [name]: newValue };
    setValues(updated);
    if (touched[name]) validate({ [name]: newValue });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validate({ [name]: values[name] });
  };

  const isValidField = (name) => touched[name] && values[name] && !errors[name];

  const inputBorderClasses = (name) => {
    if (errors[name]) return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    if (isValidField(name)) return 'border-emerald-500 focus:border-emerald-500 focus:ring-emerald-500';
    return 'border-gray-200 focus:border-blue-500 focus:ring-blue-500';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(values).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);
    validate(values);

    const hasErrors = Object.keys(errors).length > 0;
    if (hasErrors) return;

    const payload = {
      name: values.name,
      email: values.email,
      password: values.password,
      role: values.role,
      department: values.department,
      // username is currently not persisted in API but kept for UI
    };

    const result = await dispatch(register(payload));
    if (register.fulfilled.match(result)) {
      // redirect handled by effect
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create an account</h2>
          <p>Join us today and start your journey.</p>
        </div>

        {/* Google Button */}
        <button
          type="button"
          className="social-button"
          onClick={(e) => e.preventDefault()}
        >
          <span className="social-icon">
            <span className="google-logo">G</span>
          </span>
          <span>Sign up with Google</span>
        </button>

        <div className="divider">
          <span>Or continue with</span>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error-message">{error}</div>}

          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>
            <div className={`field-wrapper ${errors.name ? 'error' : ''}`}>
              <span className="field-icon">
                <User size={18} />
              </span>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`field-control ${inputBorderClasses('name')}`}
              />
            </div>
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <div className="field-wrapper">
              <span className="field-icon">
                <User size={18} />
              </span>
              <input
                type="text"
                name="username"
                placeholder="johndoe123"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                className="field-control border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
              {values.username && (
                <span className="field-trailing text-emerald-500">
                  <BadgeCheck size={16} />
                </span>
              )}
            </div>
          </div>

          {/* Role */}
          <div className="form-group">
            <label>Select Role</label>
            <div className={`field-wrapper ${errors.role ? 'error' : ''}`}>
              <span className="field-icon">
                <UserCircle2 size={18} />
              </span>
              <select
                name="role"
                value={values.role}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`field-control select-control ${inputBorderClasses('role')}`}
              >
                <option value="" disabled>
                  Select Role
                </option>
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
              </select>
              <span className="field-trailing">
                <ChevronDown size={16} />
              </span>
            </div>
            {errors.role && <p className="field-error">{errors.role}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>
            <div className={`field-wrapper ${errors.email ? 'error' : ''}`}>
              <span className="field-icon">
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`field-control ${inputBorderClasses('email')}`}
              />
            </div>
            {errors.email && <p className="field-error">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <div className={`field-wrapper ${errors.password ? 'error' : ''}`}>
              <span className="field-icon">
                <Lock size={18} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="********"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`field-control ${inputBorderClasses('password')}`}
              />
              <button
                type="button"
                className="field-trailing"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="field-error">{errors.password}</p>}
          </div>

          {/* Department */}
          <div className="form-group">
            <label>Department (optional)</label>
            <div className="field-wrapper">
              <span className="field-icon">
                <Building2 size={18} />
              </span>
              <input
                type="text"
                name="department"
                placeholder="e.g. Marketing"
                value={values.department}
                onChange={handleChange}
                onBlur={handleBlur}
                className="field-control border-gray-200 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Terms */}
          <div className="mt-2">
            <label className="flex items-start gap-2 text-xs text-gray-500">
              <input
                type="checkbox"
                name="agree"
                checked={values.agree}
                onChange={handleChange}
                onBlur={handleBlur}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>
                I agree to the{' '}
                <button
                  type="button"
                  className="text-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Terms of Service
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  className="text-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Privacy Policy
                </button>
              </span>
            </label>
            {errors.agree && <p className="field-error mt-1">{errors.agree}</p>}
          </div>

          {/* Primary button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="primary-button"
            >
              {loading ? (
                <>
                  <span className="spinner" /> Creating account...
                </>
              ) : (
                <>
                  <span>Create Account</span>
                </>
              )}
            </button>
          </div>

          {/* Login link */}
          <p className="auth-footer">
            Already have an account?{' '}
            <Link to="/login" className="text-link">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default EmployeeRegister;
