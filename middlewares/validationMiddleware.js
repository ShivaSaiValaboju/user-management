function validateCreateUser (req, res, next) {
  const { full_name, mob_num, pan_num, manager_id } = req.body;
  if (!full_name || !mob_num || !pan_num || !manager_id) {
    return res.status(400).json({ error: 'Missing required keys' });
  }
  next();
}

function validateGetUsers(req, res, next) {
  next();
}

function validateDeleteUser (req, res, next) {
  const { user_id, mob_num } = req.body;
  if (!user_id && !mob_num) {
    return res.status(400).json({ error: 'user_id or mob_num is required' });
  }
  next();
}

function validateUpdateUser (req, res, next) {
  const { user_ids, update_data } = req.body;
  if (!user_ids || !Array.isArray(user_ids) || user_ids.length === 0) {
    return res.status(400).json({ error: 'user_ids array is required' });
  }
  if (!update_data || typeof update_data !== 'object') {
    return res.status(400).json({ error: 'update_data object is required' });
  }
  next();
}

module.exports = {
  validateCreateUser ,
  validateGetUsers,
  validateDeleteUser ,
  validateUpdateUser 
};