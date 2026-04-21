const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

const db = new sqlite3.Database('./mesh.db');

async function seed() {
  const hash = await bcrypt.hash('password123', 10);
  
  db.serialize(() => {
    // Insert Users with Location (Lat/Lng near a hypothetical hostel)
    db.run(`INSERT INTO users (name, email, password, block, room, trustScore, lat, lng) VALUES ('Rahul Sharma', 'rahul@example.com', ?, 'Block A', '214', 4.8, 28.7041, 77.1025)`, [hash]);
    db.run(`INSERT INTO users (name, email, password, block, room, trustScore, lat, lng) VALUES ('Sanjay', 'sanjay@example.com', ?, 'Block C', '102', 5.0, 28.7045, 77.1030)`, [hash]);
    db.run(`INSERT INTO users (name, email, password, block, room, trustScore, lat, lng) VALUES ('Rohan', 'rohan@example.com', ?, 'Block B', '305', 3.5, 28.7035, 77.1020)`, [hash]);

    // Insert Items
    db.run(`INSERT INTO items (name, category, description, ownerId, status, isPublic, trustRequired, priceType, priceRate) 
            VALUES ('Scientific Calculator', 'Electronics', 'Casio fx-991EX. Please return with cover.', 1, 'Available', 1, 3, 'Free', 0)`);
    db.run(`INSERT INTO items (name, category, description, ownerId, status, isPublic, trustRequired, priceType, priceRate) 
            VALUES ('Graphing Calculator', 'Electronics', 'TI-84 Plus CE. Battery might be low.', 2, 'Available', 1, 4, 'Paid', 20)`);
    db.run(`INSERT INTO items (name, category, description, ownerId, status, isPublic, trustRequired, priceType, priceRate) 
            VALUES ('Arduino Uno Kit', 'Electronics', 'Complete starter kit with breadboard and jumper wires.', 3, 'Available', 1, 2, 'Free', 0)`);
  });

  setTimeout(() => {
    console.log("Database seeded successfully!");
    db.close();
  }, 1000);
}

seed();
