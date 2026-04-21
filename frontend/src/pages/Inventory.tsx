import { Plus, Settings2, Share2, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUserMesh } from '../hooks/useUserMesh';
import { useAuth } from '../context/AuthContext';
import './Inventory.css';

export default function Inventory() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { inventory, loading } = useUserMesh(user?.id || 0);

  return (
    <div className="inventory-page" style={{paddingBottom: 100}}>
      <header className="page-header">
        <h1>My Inventory</h1>
        <p className="caption">Manage items you share with the mesh</p>
      </header>

      <button className="btn-primary add-item-btn" onClick={() => navigate('/add-item')}>
        <Plus size={20} /> Add New Item
      </button>

      <div className="inventory-section">
        <h2>Active Listings ({inventory.length})</h2>
        
        {loading ? (
          <p>Loading inventory...</p>
        ) : inventory.length === 0 ? (
          <p style={{color: 'var(--brand-gray-light)'}}>You haven't added any items yet.</p>
        ) : (
          inventory.map(item => (
            <div key={item.id} className="card-lg bg-gray inventory-card">
              <div className="inventory-header">
                <span className={`status-badge ${item.status === 'Available' ? 'available' : 'lent'}`}>{item.status}</span>
                <button className="icon-btn-small"><Settings2 size={16}/></button>
              </div>
              <div className="inventory-body">
                <div className="item-image-lg placeholder-img" style={{backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12}}></div>
                <div className="item-details-large">
                  <h3>{item.name}</h3>
                  <p className="caption">{item.category}</p>
                  <div className="trust-req">
                    <span className="dot brand-primary"></span>
                    <span>Requires {item.trustRequired}+ Stars</span>
                  </div>
                  <div style={{marginTop: 4, fontSize: 12, color: 'var(--brand-yellow)'}}>
                    {item.priceType === 'Free' ? 'Free to borrow' : `₹${item.priceRate}/day`}
                  </div>
                </div>
              </div>
              <div className="inventory-footer">
                <button className="share-btn"><Share2 size={16}/> Mesh ID: {item.id}</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
