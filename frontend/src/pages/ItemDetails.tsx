import { useParams, useNavigate } from 'react-router-dom';
import { useMesh } from '../hooks/useMesh';
import { ArrowLeft, MapPin, Shield, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = 'http://192.168.137.123:8080/api';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, loading } = useMesh();
  const { token } = useAuth();
  
  const item = items.find(i => i.id === Number(id));

  const handleRequest = async () => {
    if (!item) return;
    try {
      const res = await fetch(`${API_BASE}/transfers/request`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ itemId: item.id, ownerId: item.owner.id })
      });
      const data = await res.json();
      if (res.ok) {
        alert("Borrow request sent! Now go to Scanner to finalize Handshake.");
        navigate('/borrow-flow');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div style={{color:'white', padding: 20}}>Loading...</div>;
  if (!item) return <div style={{color:'white', padding: 20}}>Item not found</div>;

  return (
    <div className="catalog-page" style={{paddingBottom: 100, minHeight: '100vh', backgroundColor: 'var(--brand-dark)'}}>
      <header className="page-header" style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <button onClick={() => navigate(-1)} style={{background: 'transparent', color: 'var(--brand-white)', padding: 4}}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{margin: 0}}>Item Details</h1>
      </header>

      <div style={{width: '100%', height: 250, backgroundColor: 'var(--brand-gray-dark)', borderRadius: 24, marginTop: 16}}></div>
      
      <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div>
          <h2 style={{color: 'var(--brand-white)', fontSize: 24}}>{item.name}</h2>
          <span style={{color: 'var(--brand-primary)', fontSize: 14, fontWeight: 600}}>{item.category}</span>
        </div>

        <p style={{color: 'var(--brand-gray-light)', fontSize: 15, lineHeight: 1.5}}>
          {item.description || 'No description provided.'}
        </p>

        <div className="card-sm bg-gray" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <span style={{display: 'block', color: 'var(--brand-gray-light)', fontSize: 12, marginBottom: 4}}>Owned by</span>
            <span style={{color: 'var(--brand-white)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6}}>
              {item.owner.name} <Shield size={14} className="brand-primary"/> {item.owner.trustScore}
            </span>
          </div>
          <div style={{textAlign: 'right'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: 4, color: 'var(--brand-gray-light)', fontSize: 13}}>
              <MapPin size={14}/> {item.distance !== undefined ? `${item.distance}m away` : item.owner.block}
            </span>
            <span style={{display: 'block', color: item.priceType === 'Free' ? 'var(--brand-primary)' : 'var(--brand-yellow)', fontWeight: 700, marginTop: 4}}>
              {item.priceType === 'Free' ? 'Free' : `₹${item.priceRate}/day`}
            </span>
          </div>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', backgroundColor: 'rgba(69, 197, 136, 0.1)', color: 'var(--brand-green)', borderRadius: 12, fontSize: 13}}>
          <CheckCircle size={16} />
          <span>Status: Available Right Now</span>
        </div>
      </div>

      <button className="primary-btn" onClick={handleRequest} style={{width: '100%', marginTop: 32}}>
        Request to Borrow
      </button>
    </div>
  );
}
