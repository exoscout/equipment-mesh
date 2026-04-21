import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin } from 'lucide-react';
import './Login.css';

const API_BASE = 'http://192.168.137.123:8080/api';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [block, setBlock] = useState('');
  const [room, setRoom] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, block, room, lat: null, lng: null })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error);
        return;
      }

      // Request Geolocation on successful signup
      if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const userWithLoc = { ...data.user, lat: pos.coords.latitude, lng: pos.coords.longitude };
            login(data.token, userWithLoc);
            navigate('/home');
          },
          () => {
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
    <div className="login-page" style={{paddingTop: 40}}>
      <div className="login-header" style={{marginBottom: 32}}>
        <h1>Join the Mesh</h1>
        <p className="caption">Create your account</p>
      </div>

      <form className="login-form" onSubmit={handleSignup}>
        {error && <div className="error-banner">{error}</div>}
        
        <div className="input-group">
          <label>Full Name</label>
          <input type="text" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>

        <div style={{display: 'flex', gap: 16}}>
          <div className="input-group" style={{flex: 1}}>
            <label>Address / Block</label>
            <input type="text" placeholder="Block A" value={block} onChange={e => setBlock(e.target.value)} required />
          </div>
          <div className="input-group" style={{flex: 1}}>
            <label>Room No.</label>
            <input type="text" placeholder="214" value={room} onChange={e => setRoom(e.target.value)} required />
          </div>
        </div>
        
        <div className="geo-notice" style={{marginTop: 16}}>
          <MapPin size={14} className="brand-primary" />
          <span>We'll request your exact location on the next step to find items near you.</span>
        </div>

        <button type="submit" className="primary-btn">Sign Up</button>
      </form>

      <div style={{textAlign: 'center', marginTop: 32}}>
        <p style={{color: 'var(--brand-gray-light)', fontSize: 14}}>
          Already have an account? <Link to="/login" style={{color: 'var(--brand-primary)', textDecoration: 'none', fontWeight: 600}}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
