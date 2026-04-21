import { NavLink } from 'react-router-dom';
import { Home, Search, Package, ScanLine, HandHeart } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav() {
  return (
    <div className="bottom-nav-container">
      <nav className="bottom-nav">
        <NavLink to="/home" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          {({ isActive }) => <Home size={22} strokeWidth={isActive ? 2.5 : 2} />}
        </NavLink>
        
        <NavLink to="/catalog" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          {({ isActive }) => <Search size={22} strokeWidth={isActive ? 2.5 : 2} />}
        </NavLink>

        <NavLink to="/requests" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          {({ isActive }) => <HandHeart size={22} strokeWidth={isActive ? 2.5 : 2} />}
        </NavLink>

        <NavLink to="/my-inventory" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          {({ isActive }) => <Package size={22} strokeWidth={isActive ? 2.5 : 2} />}
        </NavLink>

        <NavLink to="/borrow-flow" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          {({ isActive }) => <ScanLine size={22} strokeWidth={isActive ? 2.5 : 2} />}
        </NavLink>
      </nav>
    </div>
  );
}
