const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'super-secret-mesh-key';

// Initialize Database
const db = new sqlite3.Database('./mesh.db', (err) => {
  if (err) console.error('Database opening error: ', err);
});

// Create Tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    block TEXT,
    room TEXT,
    trustScore REAL DEFAULT 5.0,
    lat REAL,
    lng REAL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    description TEXT,
    ownerId INTEGER,
    status TEXT DEFAULT 'Available',
    isPublic BOOLEAN DEFAULT 1,
    trustRequired INTEGER DEFAULT 1,
    priceType TEXT DEFAULT 'Free',
    priceRate REAL DEFAULT 0,
    FOREIGN KEY(ownerId) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS transfers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transferId TEXT UNIQUE,
    itemId INTEGER,
    ownerId INTEGER,
    borrowerId INTEGER,
    timestamp TEXT,
    status TEXT,
    returnDate TEXT,
    FOREIGN KEY(itemId) REFERENCES items(id),
    FOREIGN KEY(ownerId) REFERENCES users(id),
    FOREIGN KEY(borrowerId) REFERENCES users(id)
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS item_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    requesterId INTEGER,
    itemName TEXT,
    description TEXT,
    status TEXT DEFAULT 'Open',
    timestamp TEXT,
    FOREIGN KEY(requesterId) REFERENCES users(id)
  )`);
});

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, block, room, lat, lng } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  
  db.run(`INSERT INTO users (name, email, password, block, room, lat, lng) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, email, hashedPassword, block, room, lat, lng],
    function(err) {
      if (err) return res.status(400).json({ error: "Email already exists" });
      const token = jwt.sign({ id: this.lastID, name, email }, JWT_SECRET);
      res.json({ token, user: { id: this.lastID, name, block, room, trustScore: 5.0 } });
    }
  );
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (err || !user) return res.status(400).json({ error: "User not found" });
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(403).json({ error: "Invalid password" });
    
    const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, JWT_SECRET);
    res.json({ token, user: { id: user.id, name: user.name, block: user.block, room: user.room, trustScore: user.trustScore } });
  });
});

// Item Routes
app.get('/api/items/catalog', authenticateToken, (req, res) => {
  const query = `
    SELECT items.*, users.name as ownerName, users.block as ownerBlock, users.trustScore as ownerTrustScore, users.lat as ownerLat, users.lng as ownerLng 
    FROM items 
    JOIN users ON items.ownerId = users.id 
    WHERE items.isPublic = 1 AND items.status = 'Available'
  `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    // Transform flat row to nested owner object
    const items = rows.map(r => ({
      id: r.id, name: r.name, category: r.category, description: r.description,
      status: r.status, isPublic: r.isPublic === 1, trustRequired: r.trustRequired, priceType: r.priceType, priceRate: r.priceRate,
      owner: { id: r.ownerId, name: r.ownerName, block: r.ownerBlock, trustScore: r.ownerTrustScore, lat: r.ownerLat, lng: r.ownerLng }
    }));
    res.json(items);
  });
});

app.get('/api/items/user/:userId', authenticateToken, (req, res) => {
  db.all(`SELECT * FROM items WHERE ownerId = ?`, [req.params.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/items', authenticateToken, (req, res) => {
  const { name, category, description, isPublic, trustRequired, priceType, priceRate } = req.body;
  db.run(`INSERT INTO items (name, category, description, ownerId, status, isPublic, trustRequired, priceType, priceRate) 
          VALUES (?, ?, ?, ?, 'Available', ?, ?, ?, ?)`,
    [name, category, description, req.user.id, isPublic ? 1 : 0, trustRequired, priceType, priceRate],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Transfer Routes (Handshake)
app.post('/api/transfers/request', authenticateToken, (req, res) => {
  const { itemId, ownerId } = req.body;
  const transferId = Math.random().toString(36).substring(2, 15); // mock uuid
  const timestamp = new Date().toISOString();
  
  db.run(`INSERT INTO transfers (transferId, itemId, ownerId, borrowerId, timestamp, status) VALUES (?, ?, ?, ?, ?, ?)`,
    [transferId, itemId, ownerId, req.user.id, timestamp, 'pending'],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ transferId });
    }
  );
});

app.post('/api/transfers/confirm/:transferId', authenticateToken, (req, res) => {
  const { transferId } = req.params;
  const timestamp = new Date().toISOString();
  
  db.get(`SELECT * FROM transfers WHERE transferId = ?`, [transferId], (err, transfer) => {
    if (err || !transfer) return res.status(404).json({ error: "Transfer not found" });
    
    // Ensure the scanner is the owner
    if (transfer.ownerId !== req.user.id) return res.status(403).json({ error: "Only the owner can confirm the handshake." });

    db.run(`UPDATE transfers SET status = 'active', timestamp = ? WHERE transferId = ?`, [timestamp, transferId], (err) => {
      if (err) return res.status(500).json({ error: err.message });
      db.run(`UPDATE items SET status = 'Lent Out' WHERE id = ?`, [transfer.itemId], (err) => {
        res.json({ success: true });
      });
    });
  });
});

app.get('/api/transfers/lent/:userId', authenticateToken, (req, res) => {
  db.all(`SELECT t.*, i.name as itemName, u.name as borrowerName, u.room as borrowerRoom 
          FROM transfers t JOIN items i ON t.itemId = i.id JOIN users u ON t.borrowerId = u.id 
          WHERE t.ownerId = ? AND t.status = 'active'`, [req.params.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.get('/api/transfers/borrowed/:userId', authenticateToken, (req, res) => {
  db.all(`SELECT t.*, i.name as itemName, u.name as ownerName, u.block as ownerBlock 
          FROM transfers t JOIN items i ON t.itemId = i.id JOIN users u ON t.ownerId = u.id 
          WHERE t.borrowerId = ? AND t.status = 'active'`, [req.params.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.get('/api/transfers/pending/borrower/:userId', authenticateToken, (req, res) => {
  db.all(`SELECT t.*, i.name as itemName, u.name as ownerName 
          FROM transfers t JOIN items i ON t.itemId = i.id JOIN users u ON t.ownerId = u.id 
          WHERE t.borrowerId = ? AND t.status = 'pending'`, [req.params.userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

// Requests Routes
app.get('/api/requests', authenticateToken, (req, res) => {
  const query = `
    SELECT r.*, u.name as requesterName, u.block as requesterBlock, u.room as requesterRoom
    FROM item_requests r
    JOIN users u ON r.requesterId = u.id
    WHERE r.status = 'Open'
    ORDER BY r.timestamp DESC
  `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/requests', authenticateToken, (req, res) => {
  const { itemName, description } = req.body;
  const timestamp = new Date().toISOString();
  db.run(`INSERT INTO item_requests (requesterId, itemName, description, timestamp) VALUES (?, ?, ?, ?)`,
    [req.user.id, itemName, description, timestamp],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

app.listen(8080, '0.0.0.0', () => {
  console.log('Express backend running on port 8080');
});
