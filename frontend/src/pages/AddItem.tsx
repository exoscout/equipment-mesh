import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, UploadCloud } from 'lucide-react';

const API_BASE = 'http://192.168.137.123:8080/api';

export default function AddItem() {
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [priceType, setPriceType] = useState('Free');
  const [priceRate, setPriceRate] = useState(0);
  const [trustRequired, setTrustRequired] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch(`${API_BASE}/items`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, category, description, isPublic, trustRequired, priceType, priceRate })
      });
      navigate('/my-inventory');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="catalog-page" style={{paddingBottom: 100}}>
      <header className="page-header" style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <button onClick={() => navigate(-1)} style={{background: 'transparent', color: 'var(--brand-white)', padding: 4}}>
          <ArrowLeft size={24} />
        </button>
        <h1 style={{margin: 0}}>Add to Mesh</h1>
      </header>

      <form className="login-form" onSubmit={handleSubmit} style={{marginTop: 24}}>
        <div style={{height: 120, border: '2px dashed var(--brand-gray-light)', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-gray-light)'}}>
          <UploadCloud size={32} style={{marginBottom: 8}} />
          <span>Upload Image</span>
        </div>

        <div className="input-group">
          <label>Item Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} style={{backgroundColor: 'var(--brand-gray-dark)', color: 'var(--brand-white)', padding: 14, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)'}}>
            <option>Electronics</option>
            <option>Tools</option>
            <option>Books</option>
            <option>Sports</option>
          </select>
        </div>

        <div className="input-group">
          <label>Description</label>
          <textarea 
            rows={3} 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            style={{backgroundColor: 'var(--brand-gray-dark)', color: 'var(--brand-white)', padding: 14, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'inherit'}}
          />
        </div>

        <div className="input-group">
          <label>Pricing</label>
          <select value={priceType} onChange={e => setPriceType(e.target.value)} style={{backgroundColor: 'var(--brand-gray-dark)', color: 'var(--brand-white)', padding: 14, borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)'}}>
            <option value="Free">Free to borrow</option>
            <option value="Paid">Paid (per day)</option>
          </select>
        </div>

        {priceType === 'Paid' && (
          <div className="input-group">
            <label>Daily Rate (₹)</label>
            <input type="number" value={priceRate} onChange={e => setPriceRate(Number(e.target.value))} />
          </div>
        )}

        <div className="input-group">
          <label>Minimum Trust Score Required: {trustRequired} ⭐</label>
          <input type="range" min="1" max="5" value={trustRequired} onChange={e => setTrustRequired(Number(e.target.value))} />
        </div>

        <button type="submit" className="primary-btn" style={{marginTop: 32}}>List Item</button>
      </form>
    </div>
  );
}
