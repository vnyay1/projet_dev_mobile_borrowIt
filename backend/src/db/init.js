const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./index');

db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

const admin = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@emsi.ma');
if (!admin) {
  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
    .run('Administrateur', 'admin@emsi.ma', bcrypt.hashSync('Admin123!', 10), 'admin');
  console.log('Compte admin de développement créé : admin@emsi.ma / Admin123!');
}
console.log('Base SQLite initialisée.');