import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { userAPI } from '../services/apiService';
import Styles from './Login.module.css';
import CustomButton from '../components/CustomButton';

export default function Login() {
  const navigate = useNavigate();
  const { login, setIsLoading, isLoading } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');

    if (!email) {
      setErr('Please enter your email');
      return;
    }

    if (!password) {
      setErr('Please enter your password');
      return;
    }

    setIsLoading(true);

    try {
      const response = await userAPI.login({ email, password });

      if (response.status === 200 && response.data.status) {
        const { data } = response.data;
        login(data, data.token);
        navigate('/');
      } else {
        setErr(response.data.message || 'Login failed');
      }
    } catch (error) {
      setErr(error.response?.data?.message || 'Something went wrong, please try again later');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${Styles.login} login-container`}>
      <div className={Styles.loginCard}>
        <h1 className={Styles.title}>Login to MyNote</h1>
        <p className={Styles.subtitle}>Access your notes anywhere, anytime</p>

        {err && <p className={Styles.err}>{err}</p>}

        <form className={Styles.form} onSubmit={handleSubmit}>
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

          <CustomButton
            btnText={isLoading ? 'Logging in...' : 'Login'}
            handler={handleSubmit}
            disabled={isLoading}
          />
        </form>

        <p className={Styles.linkText}>
          Don't have an account? <Link to="/register">Create one here</Link>
        </p>

        <div className={Styles.footer}>
          <p>© 2024 MyNote. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

