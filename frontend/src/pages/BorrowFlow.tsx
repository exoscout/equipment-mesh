import { useState, useEffect } from 'react';
import { ScanLine, QrCode, CheckCircle2 } from 'lucide-react';
import QRCode from 'react-qr-code';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useUserMesh } from '../hooks/useUserMesh';
import { useAuth } from '../context/AuthContext';
import './BorrowFlow.css';

const API_BASE = 'http://192.168.137.123:8080/api';

export default function BorrowFlow() {
  const [mode, setMode] = useState<'scan' | 'show'>('scan');
  const [scanned, setScanned] = useState(false);
  const [scanMessage, setScanMessage] = useState('');
  
  const { user, token } = useAuth();
  const { borrowed, refetch } = useUserMesh(user?.id || 0);

  // Get the first pending borrowed item to generate the QR code
  // The backend was modified to return 'pending' transfers for borrower
  const [pendingTransfer, setPendingTransfer] = useState<any>(null);

  useEffect(() => {
    if (user && mode === 'show') {
      fetch(`${API_BASE}/transfers/pending/borrower/${user.id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) setPendingTransfer(data[0]);
      });
    }
  }, [user, mode, token]);

  useEffect(() => {
    if (mode === 'scan' && !scanned) {
      const scanner = new Html5QrcodeScanner("reader", { fps: 10, qrbox: {width: 250, height: 250} }, false);
      scanner.render(
        async (decodedText) => {
          scanner.clear();
          setScanMessage('Processing handshake...');
          try {
            const res = await fetch(`${API_BASE}/transfers/confirm/${decodedText}`, {
              method: 'POST',
              headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
              setScanMessage('Handshake Confirmed!');
              setScanned(true);
            } else {
              const err = await res.json();
              alert(err.error || 'Handshake failed.');
            }
          } catch (e) {
            alert('Network error confirming handshake.');
          }
        }, 
        (err) => {}
      );

      return () => {
        scanner.clear().catch(e => console.error("Failed to clear scanner", e));
      };
    }
  }, [mode, scanned, token]);

  return (
    <div className="borrow-page">
      <div className="toggle-container">
        <div className="toggle-bg">
          <button className={`toggle-btn ${mode === 'scan' ? 'active' : ''}`} onClick={() => setMode('scan')}>
            <ScanLine size={18} /> Scan QR
          </button>
          <button className={`toggle-btn ${mode === 'show' ? 'active' : ''}`} onClick={() => setMode('show')}>
            <QrCode size={18} /> Show QR
          </button>
        </div>
      </div>

      {mode === 'scan' ? (
        <div className="scan-section">
          {!scanned ? (
            <>
              <div className="viewfinder-container" style={{ position: 'relative', overflow: 'hidden', padding: 0 }}>
                {/* Real Camera Feed */}
                <div id="reader" style={{ width: '100%', height: '100%', border: 'none' }}></div>
                
                {/* Stylistic Overlay */}
                <div className="viewfinder-frame" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
                  <div className="corner top-left"></div>
                  <div className="corner top-right"></div>
                  <div className="corner bottom-left"></div>
                  <div className="corner bottom-right"></div>
                  <div className="scan-line"></div>
                </div>
              </div>
              <p className="instruction-text">Point camera at the borrower's QR code.</p>
              {scanMessage && <p style={{color: 'var(--brand-primary)', marginTop: 10}}>{scanMessage}</p>}
            </>
          ) : (
            <div className="success-modal">
              <CheckCircle2 size={64} className="success-icon" />
              <h2>{scanMessage}</h2>
              <p>Item has been officially transferred in the mesh.</p>
              <button className="btn-primary" onClick={() => { setScanned(false); setScanMessage(''); }}>Done</button>
            </div>
          )}
        </div>
      ) : (
        <div className="show-section">
          <div className="card-lg bg-white qr-card">
            {pendingTransfer ? (
              <>
                <h2>Borrow Request</h2>
                <p className="caption">Item: {pendingTransfer.itemName}</p>
                <div className="qr-placeholder" style={{display: 'flex', justifyContent: 'center', padding: 20}}>
                  <QRCode value={pendingTransfer.transferId} size={200} fgColor="var(--brand-dark)" />
                </div>
                <p className="instruction-dark">Show this to the owner to confirm the transfer.</p>
              </>
            ) : (
              <div style={{padding: 40, textAlign: 'center'}}>
                <h3 style={{color: 'var(--brand-dark)'}}>No Pending Requests</h3>
                <p className="caption" style={{color: '#666'}}>Request to borrow an item from the Catalog first.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
