import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { userAPI } from '../services/apiService';
import Styles from './Login.module.css';
import CustomButton from '../components/CustomButton';

export default function SignUp() {
  const navigate = useNavigate();
  const { login, setIsLoading, isLoading } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');

    // Validation
    if (!name) {
      setErr('Please enter your name');
      return;
    }

    if (!email) {
      setErr('Please enter your email');
      return;
    }

    if (!password) {
      setErr('Please enter a password');
      return;
    }

    if (password !== confirmPassword) {
      setErr('Passwords do not match');
      return;
    }

    if (!phone) {
      setErr('Please enter your phone number');
      return;
    }

    if (phone.length !== 10) {
      setErr('Please enter a valid 10-digit phone number');
      return;
    }

    if (!role) {
      setErr('Please select a role');
      return;
    }

    setIsLoading(true);

    try {
      const payload = { name, email, password, phone, role };
      const response = await userAPI.register(payload);

      if (response.status === 201 && response.data.status) {
        navigate('/login');
      } else {
        setErr(response.data.message || 'Registration failed');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'Something went wrong, please try again later');
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${Styles.login} signup-container`}>
      <div className={Styles.loginCard}>
        <h1 className={Styles.title}>Create Your Account</h1>
        <p className={Styles.subtitle}>Join MyNote and organize your thoughts</p>

        {err && <p className={Styles.err}>{err}</p>}

        <form className={Styles.form} onSubmit={handleSubmit}>
          <div className={Styles.formGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              className={Styles.inputField}
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className={Styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className={Styles.inputField}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className={Styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter your 10-digit phone number"
              className={Styles.inputField}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={isLoading}
              maxLength="10"
            />
          </div>

          <div className={Styles.formGroup}>
            <label htmlFor="role">Select Role</label>
            <select
              id="role"
              className={`${Styles.inputField} ${Styles.select}`}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={isLoading}
            >
              <option value="">-- Select Role --</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="guest">Guest</option>
            </select>
          </div>

          <div className={Styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className={Styles.inputField}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className={Styles.formGroup}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className={Styles.inputField}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <CustomButton
            btnText={isLoading ? 'Creating Account...' : 'Sign Up'}
            handler={handleSubmit}
            disabled={isLoading}
          />
        </form>

        <p className={Styles.linkText}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>

        <div className={Styles.footer}>
          <p>© 2024 MyNote. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

