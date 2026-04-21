import { Star, MapPin, LogOut, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="profile-pic-large">
          <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=random`} alt="User" />
        </div>
        <h1>{user?.name}</h1>
        <p className="caption">Trust Score: {user?.trustScore}</p>
      </header>

      <div className="card-lg bg-yellow trust-card">
        <div className="trust-score">
          <h2>{user?.trustScore.toFixed(1)}</h2>
          <div className="stars">
            <Star size={16} fill="var(--brand-dark)" />
            <Star size={16} fill="var(--brand-dark)" />
            <Star size={16} fill="var(--brand-dark)" />
            <Star size={16} fill="var(--brand-dark)" />
            <Star size={16} strokeWidth={1} />
          </div>
        </div>
        <p className="trust-label">Excellent Borrower</p>
        <p className="caption" style={{color: 'var(--brand-dark)', opacity: 0.8}}>Based on 24 completed handshakes</p>
      </div>

      <div className="settings-list">
        <div className="setting-item">
          <div className="setting-icon bg-gray"><MapPin size={18}/></div>
          <div className="setting-details">
            <h3>Hostel Location</h3>
            <p className="caption">{user?.block}, Room {user?.room}</p>
          </div>
          <ChevronRight size={20} className="text-muted" />
        </div>

        <div className="setting-item">
          <div className="setting-icon bg-gray"><Settings size={18}/></div>
          <div className="setting-details">
            <h3>Account Settings</h3>
            <p className="caption">Notifications, Privacy</p>
          </div>
          <ChevronRight size={20} className="text-muted" />
        </div>

        <div className="setting-item" onClick={handleLogout} style={{cursor: 'pointer'}}>
          <div className="setting-icon" style={{backgroundColor: 'rgba(255,90,22,0.1)', color: 'var(--brand-primary)'}}>
            <LogOut size={18}/>
          </div>
          <div className="setting-details">
            <h3 style={{color: 'var(--brand-primary)'}}>Log Out</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
