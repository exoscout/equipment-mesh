import { Search, Filter, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMesh } from '../hooks/useMesh';
import './Catalog.css';

export default function Catalog() {
  const { items, loading } = useMesh();
  const navigate = useNavigate();

  return (
    <div className="catalog-page">
      <header className="page-header">
        <h1>Discover Items</h1>
        <p className="caption">Find equipment available in your hostel block</p>
      </header>

      <div className="search-section">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input type="text" placeholder="Search for tools, books, electronics..." />
        </div>
        <button className="filter-btn">
          <Filter size={20} />
        </button>
      </div>

      <div className="category-pills">
        <span className="pill active-pill">All</span>
        <span className="pill">Electronics</span>
        <span className="pill">Tools</span>
        <span className="pill">Books</span>
        <span className="pill">Sports</span>
      </div>

      <div className="catalog-grid">
        {loading ? (
          <p style={{textAlign: 'center', marginTop: 20}}>Loading mesh items...</p>
        ) : items.length === 0 ? (
          <p style={{textAlign: 'center', marginTop: 20}}>No items available right now.</p>
        ) : (
          items.map(item => (
            <div key={item.id} className="card-sm bg-gray catalog-card" onClick={() => navigate(`/item/${item.id}`)} style={{cursor: 'pointer'}}>
              <div className="item-image placeholder-img"></div>
              <div className="item-details">
                <h3>{item.name}</h3>
                <span className="owner-trust">
                  Owner: {item.owner?.name} ⭐({item.owner?.trustScore || 'New'})
                </span>
                <div className="item-meta">
                  <span className="location">
                    <MapPin size={12}/> {item.distance !== undefined ? `${item.distance}m away` : item.owner?.block}
                  </span>
                  <span className={`price ${item.priceType === 'Free' ? 'brand-primary' : 'brand-yellow'}`}>
                    {item.priceType === 'Free' ? 'Free' : `₹${item.priceRate}/day`}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
