import { ArrowLeft, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useUserMesh } from '../hooks/useUserMesh';

export default function Borrowed() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { borrowed, loading } = useUserMesh(user?.id || 0);

  return (
    <div className="catalog-page">
      <header className="page-header" style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <button onClick={() => navigate(-1)} style={{background: 'transparent', color: 'var(--brand-white)', padding: 4}}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{margin: 0}}>Borrowed Items</h1>
      </header>
      
      <p className="caption" style={{marginLeft: 40}}>Track the items you are currently borrowing</p>

      <div className="catalog-grid" style={{marginTop: 16}}>
        {loading ? <p>Loading...</p> : borrowed.length === 0 ? <p>No borrowed items.</p> : borrowed.map(transfer => (
          <div key={transfer.id} className="card-sm bg-gray catalog-card">
            <div className="item-image placeholder-img" style={{backgroundColor: 'rgba(255,255,255,0.05)'}}></div>
            <div className="item-details">
              <h3>{transfer.itemName}</h3>
              <span className="owner-trust">Borrowed from: <strong>{transfer.ownerName} ({transfer.ownerBlock || 'Unknown'})</strong></span>
              <div className="item-meta">
                <span className="location" style={{color: 'var(--brand-primary)'}}><Clock size={12}/> Since {new Date(transfer.timestamp).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
