const db = require('../db/database');

function createUser (user) {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO users 
      (user_id, full_name, mob_num, pan_num, manager_id, created_at, updated_at, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.run(sql, [
      user.user_id,
      user.full_name,
      user.mob_num,
      user.pan_num,
      user.manager_id,
      user.created_at,
      user.updated_at,
      user.is_active ? 1 : 0
    ], function(err) {
      if (err) reject(err);
      else resolve();
    });
  });
}

function getUsers(filters = {}) {
  return new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM users WHERE is_active = 1';
    const params = [];

    if (filters.user_id) {
      sql += ' AND user_id = ?';
      params.push(filters.user_id);
    }
    if (filters.mob_num) {
      sql += ' AND mob_num = ?';
      params.push(filters.mob_num);
    }
    if (filters.manager_id) {
      sql += ' AND manager_id = ?';
      params.push(filters.manager_id);
    }

    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function deleteUser (filters) {
  return new Promise((resolve, reject) => {
    let sql = 'DELETE FROM users WHERE ';
    const params = [];
    if (filters.user_id) {
      sql += 'user_id = ?';
      params.push(filters.user_id);
    } else if (filters.mob_num) {
      sql += 'mob_num = ?';
      params.push(filters.mob_num);
    } else {
      reject(new Error('user_id or mob_num required'));
      return;
    }

    db.run(sql, params, function(err) {
      if (err) reject(err);
      else if (this.changes === 0) reject(new Error('User  not found'));
      else resolve();
    });
  });
}

function updateUser (user_id, updateData) {
  return new Promise((resolve, reject) => {
    const fields = [];
    const params = [];

    if (updateData.full_name) {
      fields.push('full_name = ?');
      params.push(updateData.full_name);
    }
    if (updateData.mob_num) {
      fields.push('mob_num = ?');
      params.push(updateData.mob_num);
    }
    if (updateData.pan_num) {
      fields.push('pan_num = ?');
      params.push(updateData.pan_num);
    }
    if (updateData.manager_id) {
      fields.push('manager_id = ?');
      params.push(updateData.manager_id);
    }
    if (fields.length === 0) {
      reject(new Error('No fields to update'));
      return;
    }

    fields.push('updated_at = ?');
    params.push(new Date().toISOString());

    params.push(user_id);

    const sql = `UPDATE users SET ${fields.join(', ')} WHERE user_id = ? AND is_active = 1`;

    db.run(sql, params, function(err) {
      if (err) reject(err);
      else if (this.changes === 0) reject(new Error('User  not found or inactive'));
      else resolve();
    });
  });
}

function deactivateUser (user_id) {
  return new Promise((resolve, reject) => {
    const sql = `UPDATE users SET is_active = 0, updated_at = ? WHERE user_id = ? AND is_active = 1`;
    db.run(sql, [new Date().toISOString(), user_id], function(err) {
      if (err) reject(err);
      else if (this.changes === 0) reject(new Error('User  not found or already inactive'));
      else resolve();
    });
  });
}

module.exports = {
  createUser ,
  getUsers,
  deleteUser ,
  updateUser ,
  deactivateUser 
};