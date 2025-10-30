import { useState, useEffect, useContext } from 'react';
import './styles/Admin.css';
import Users from './Users';
import { AuthContext } from '../context/AuthContext';

const Admin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userCount, setUserCount] = useState(0); // Only user count

  const {usercount}=useContext(AuthContext);
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsLoggedIn(true);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
    setError('');
  };

  useEffect(() => {
    const fetchUserCount = async () => {
      try {
        const response = await fetch('http://localhost:5000/admin/usercount');
        const data = await response.json();
        if (response.ok) {
          setUserCount(data.count);
        }
      } catch (err) {
        console.error('Error fetching user count:', err);
      }
    };

    if (isLoggedIn) {
      fetchUserCount();
    }
  }, [isLoggedIn]);

  return (
    <div className="admin-container">
      {!isLoggedIn ? (
        <div className="admin-login-container">
          <h2 className="admin-login-title">Login</h2>
          <form className="admin-form" onSubmit={handleLogin}>
            <div className="admin-form-group">
              <label className="admin-label" htmlFor="email">Email:</label>
              <input
                className="admin-input"
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="admin-form-group">
              <label className="admin-label" htmlFor="password">Password:</label>
              <input
                className="admin-input"
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            {error && <div className="admin-error">{error}</div>}
            <button className="admin-button" type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      ) : (
        <div className="admin-dashboard">
          <div className="admin-welcome">
            <h2 className="admin-welcome-message">Welcome, Admin!</h2>
            <button className="admin-logout-button" onClick={handleLogout}>Logout</button>
          </div>

          <div className="admin-user-count">
            <p>Total Users: {usercount}</p>
          </div>

          <Users />
        </div>
      )}
    </div>
  );
};

export default Admin;
