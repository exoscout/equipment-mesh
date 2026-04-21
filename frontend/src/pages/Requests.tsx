import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, HandHeart, Send } from 'lucide-react';

const API_BASE = 'http://192.168.137.123:8080/api';

interface ItemRequest {
  id: number;
  requesterId: number;
  itemName: string;
  description: string;
  status: string;
  timestamp: string;
  requesterName: string;
  requesterBlock: string;
  requesterRoom: string;
}

export default function Requests() {
  const { user, token } = useAuth();
  const [requests, setRequests] = useState<ItemRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  const [newItemName, setNewItemName] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/requests`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setRequests(await res.json());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handlePostRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ itemName: newItemName, description: newDescription })
      });
      if (res.ok) {
        setShowForm(false);
        setNewItemName('');
        setNewDescription('');
        fetchRequests();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="catalog-page" style={{paddingBottom: 100, minHeight: '100vh', backgroundColor: 'var(--brand-dark)'}}>
      <header className="page-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div>
          <h1>Community Board</h1>
          <p className="caption">Help others by lending what they need</p>
        </div>
        <button className="icon-btn-small" onClick={() => setShowForm(!showForm)} style={{backgroundColor: 'var(--brand-primary)', color: 'var(--brand-dark)'}}>
          <Plus size={20} />
        </button>
      </header>

      {showForm && (
        <form onSubmit={handlePostRequest} className="card-lg" style={{backgroundColor: 'var(--brand-gray-dark)', marginTop: 24, padding: 20}}>
          <h3 style={{marginBottom: 16}}>Ask the Mesh</h3>
          <div className="input-group" style={{marginBottom: 16}}>
            <label>What do you need?</label>
            <input type="text" value={newItemName} onChange={e => setNewItemName(e.target.value)} placeholder="e.g. Type-C Adapter" required />
          </div>
          <div className="input-group" style={{marginBottom: 20}}>
            <label>Details</label>
            <textarea rows={2} value={newDescription} onChange={e => setNewDescription(e.target.value)} placeholder="Need it for 2 hours..." style={{backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: 12, borderRadius: 8}} required />
          </div>
          <button type="submit" className="primary-btn" style={{width: '100%', padding: 12}}>
            <Send size={16} style={{display: 'inline', marginRight: 8, verticalAlign: 'text-bottom'}}/> Post Request
          </button>
        </form>
      )}

      <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16}}>
        {loading ? <p>Loading requests...</p> : requests.length === 0 ? <p style={{color: '#666'}}>No active requests.</p> : requests.map(req => (
          <div key={req.id} className="card-lg bg-gray" style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
              <div>
                <h3 style={{color: 'var(--brand-primary)', fontSize: 18}}>{req.itemName}</h3>
                <span style={{color: 'var(--brand-gray-light)', fontSize: 13}}>Requested by {req.requesterName}</span>
              </div>
              <span style={{fontSize: 12, color: 'var(--brand-gray-light)'}}>
                {new Date(req.timestamp).toLocaleDateString()}
              </span>
            </div>
            
            <p style={{color: 'var(--brand-white)', fontSize: 14, lineHeight: 1.4}}>
              "{req.description}"
            </p>

            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8}}>
              <span style={{fontSize: 12, color: 'var(--brand-gray-light)'}}>
                📍 {req.requesterBlock} - Room {req.requesterRoom}
              </span>
              
              {user?.id !== req.requesterId && (
                <button style={{backgroundColor: 'rgba(69, 197, 136, 0.15)', color: 'var(--brand-green)', border: 'none', padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer'}}>
                  <HandHeart size={16} /> I Have This
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
