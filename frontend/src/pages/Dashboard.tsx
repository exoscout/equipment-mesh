import { Bell, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUserMesh } from '../hooks/useUserMesh';
import { useMesh } from '../hooks/useMesh';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lentOut, borrowed, loading: userLoading } = useUserMesh(user?.id || 0);
  const { items: recentItems, loading: catalogLoading } = useMesh();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="user-greeting" onClick={() => navigate('/profile')} style={{cursor: 'pointer'}}>
          <div className="profile-pic">
            <img src="https://i.pravatar.cc/100?img=11" alt="User" />
          </div>
          <span className="greeting">Good Morning, {user?.name.split(' ')[0]}</span>
        </div>
        <button className="icon-btn">
          <Bell size={20} />
        </button>
      </header>

      <section className="section-container">
        <h2>Mesh Stats</h2>
        
        <div className="stats-grid">
          <div className="card-sm bg-green stat-box" onClick={() => navigate('/lent-out')}>
            <div className="stat-icon-wrapper">
              <span className="inner-icon">↑</span>
            </div>
            <div className="stat-info">
              <h3>Lent Out</h3>
              <div className="stat-footer-large">
                <span className="stat-number">{userLoading ? '-' : lentOut.length}</span>
                <ArrowRight size={16} className="arrow-icon"/>
              </div>
            </div>
          </div>

          <div className="card-sm bg-green stat-box" onClick={() => navigate('/borrowed')}>
            <div className="stat-info">
              <h3>Borrowed</h3>
              <div className="stat-footer-large">
                <span className="stat-number">{userLoading ? '-' : borrowed.length}</span>
                <ArrowRight size={16} className="arrow-icon"/>
              </div>
            </div>
          </div>
        </div>

        <div className="card-sm bg-green full-action-card" onClick={() => navigate('/borrow-flow')}>
          <div className="action-icon">⚯</div>
          <h3>Scan QR Code</h3>
        </div>
      </section>

      <section className="section-container">
        <div className="card-lg bg-purple items-card">
          <h3>Recently Added</h3>
          <p className="caption" style={{color: 'var(--brand-dark)', marginTop: 4, marginBottom: 16}}>
            New items available in your block
          </p>
          <div className="item-list">
            {catalogLoading ? <p>Loading...</p> : recentItems.length === 0 ? <p>No items found.</p> : recentItems.slice(0, 3).map((item, idx) => (
              <div key={item.id} className="item-row" onClick={() => navigate(`/item/${item.id}`)} style={{cursor: 'pointer'}}>
                <div className={`dot ${idx % 2 === 0 ? 'brand-primary' : 'brand-dark'}`}></div>
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
