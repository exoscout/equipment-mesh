import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import BottomNav from './components/layout/BottomNav';
import Dashboard from './pages/Dashboard';
import Catalog from './pages/Catalog';
import Inventory from './pages/Inventory';
import BorrowFlow from './pages/BorrowFlow';
import Profile from './pages/Profile';
import LentOut from './pages/LentOut';
import Borrowed from './pages/Borrowed';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AddItem from './pages/AddItem';
import ItemDetails from './pages/ItemDetails';
import Requests from './pages/Requests';

// Capacitor imports
import { Capacitor } from '@capacitor/core';
import { Camera } from '@capacitor/camera';

function ProtectedRoutes() {
  const { token } = useAuth();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/my-inventory" element={<Inventory />} />
          <Route path="/borrow-flow" element={<BorrowFlow />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/lent-out" element={<LentOut />} />
          <Route path="/borrowed" element={<Borrowed />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/item/:id" element={<ItemDetails />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

function App() {
  useEffect(() => {
    // Check/Request camera permissions on startup if running on a native device
    if (Capacitor.isNativePlatform()) {
      Camera.requestPermissions().then((result) => {
        console.log('Camera permission result:', result);
      }).catch(err => {
        console.error('Error requesting camera permissions:', err);
      });
    }
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<ProtectedRoutes />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
