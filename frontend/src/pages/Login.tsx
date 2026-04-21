import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin } from 'lucide-react';
import './Login.css';

const API_BASE = 'http://192.168.137.123:8080/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error);
        return;
      }

      // Request Geolocation
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const userWithLoc = { ...data.user, lat: pos.coords.latitude, lng: pos.coords.longitude };
            login(data.token, userWithLoc);
            navigate('/home');
          },
          () => {
            // If denied, still login
            login(data.token, data.user);
            navigate('/home');
          }
        );
      } else {
        login(data.token, data.user);
        navigate('/home');
      }
    } catch (err) {
      setError('Connection failed. Is the server running?');
    }
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <h1>Inventory Mesh</h1>
        <p className="caption">Sign in to your hostel network</p>
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        {error && <div className="error-banner">{error}</div>}
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="rahul@example.com" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        
        <div className="geo-notice">
          <MapPin size={14} className="brand-primary" />
          <span>We'll request your location to find items near you.</span>
        </div>

        <button type="submit" className="primary-btn">Sign In</button>
      </form>

      <div style={{textAlign: 'center', marginTop: 32}}>
        <p style={{color: 'var(--brand-gray-light)', fontSize: 14}}>
          Don't have an account? <Link to="/signup" style={{color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: 600}}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
