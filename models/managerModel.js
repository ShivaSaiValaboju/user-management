const db = require('../db/database');

function isManagerActive(manager_id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM managers WHERE manager_id = ? AND is_active = 1';
    db.get(sql, [manager_id], (err, row) => {
      if (err) reject(err);
      else resolve(!!row);
    });
  });
}

module.exports = {
  isManagerActive
};