const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.resolve(__dirname, 'user_management.db'), (err) => {
  if (err) {
    console.error('Error opening database', err);
  } else {
    db.run(`CREATE TABLE IF NOT EXISTS managers (
      manager_id TEXT PRIMARY KEY,
      is_active INTEGER NOT NULL
    )`);
    db.run(`CREATE TABLE IF NOT EXISTS users (
      user_id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      mob_num TEXT NOT NULL,
      pan_num TEXT NOT NULL,
      manager_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      is_active INTEGER NOT NULL,
      FOREIGN KEY(manager_id) REFERENCES managers(manager_id)
    )`);
    db.get('SELECT COUNT(*) as count FROM managers', (err, row) => {
      if (row.count === 0) {
        const insert = 'INSERT INTO managers (manager_id, is_active) VALUES (?, ?)';
        const sampleManagers = [
          ['11111111-1111-1111-1111-111111111111', 1],
          ['22222222-2222-2222-2222-222222222222', 1],
          ['33333333-3333-3333-3333-333333333333', 0]
        ];
        sampleManagers.forEach(m => db.run(insert, m));
      }
    });
  }
});

module.exports = db;