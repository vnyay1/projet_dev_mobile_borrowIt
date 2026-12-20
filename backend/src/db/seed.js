const bcrypt = require('bcryptjs');
const db = require('./index');

const hash = (p) => bcrypt.hashSync(p, 10);

const insertUser = db.prepare(
  'INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
);
insertUser.run('Administrateur', 'admin@emsi.ma', hash('Admin123!'), 'admin');
insertUser.run('Étudiant Démo', 'etudiant@emsi.ma', hash('Etudiant123!'), 'student');

const student = db.prepare('SELECT id FROM users WHERE email = ?').get('etudiant@emsi.ma');
const count = db.prepare('SELECT COUNT(*) AS c FROM items').get().c;
if (count === 0) {
  const insertItem = db.prepare(
    'INSERT INTO items (owner_id, title, description, category) VALUES (?, ?, ?, ?)'
  );
  insertItem.run(student.id, 'Calculatrice scientifique', 'Casio fx-991', 'Calculatrices');
  insertItem.run(student.id, 'Chargeur USB-C', 'Chargeur 30W', 'Chargeurs');
}
console.log('Données de démonstration insérées (admin@emsi.ma / Admin123!).');
