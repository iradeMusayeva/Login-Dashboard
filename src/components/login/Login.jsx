import React, { useState } from 'react';
import './Login.scss';
import { login } from '../../Services/api';

const Login = ({ onLogin, onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login(email, password);

      if (response.accessToken) {
        localStorage.setItem('accessToken', response.accessToken);
      }
      if (response.refreshToken) {
        localStorage.setItem('refreshToken', response.refreshToken);
      }
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
        onLogin(response.user);
      } else {
        setError('Giriş uğursuz oldu');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Giriş zamanı xəta baş verdi';
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Sign in</h1>
          <p>Hesabınıza daxil olun</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email ünvanınızı daxil edin"
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Şifrə</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifrənizi daxil edin"
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Giriş edilir...' : 'Sign in'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Hesabınız yoxdursa?{' '}
            <button
              type="button"
              onClick={onSwitch}
              className="link-button"
            >
              Qeydiyyatdan keçin
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
