const { v4: uuidv4 } = require('uuid');
const userModel = require('../models/userModel');
const managerModel = require('../models/managerModel');
const { validateFullName, validateMobileNumber, validatePAN } = require('../utils/validators');

async function createUser (req, res, next) {
  try {
    const { full_name, mob_num, pan_num, manager_id } = req.body;

    const isManagerValid = await managerModel.isManagerActive(manager_id);
    if (!isManagerValid) {
      return res.status(400).json({ error: 'Invalid or inactive manager_id' });
    }

    const normalizedMob = validateMobileNumber(mob_num);
    if (!normalizedMob) {
      return res.status(400).json({ error: 'Invalid mobile number' });
    }

    const validPAN = validatePAN(pan_num);
    if (!validPAN) {
      return res.status(400).json({ error: 'Invalid PAN number' });
    }

    if (!validateFullName(full_name)) {
      return res.status(400).json({ error: 'full_name must not be empty' });
    }

    const user_id = uuidv4();
    const now = new Date().toISOString();

    await userModel.createUser ({
      user_id,
      full_name,
      mob_num: normalizedMob,
      pan_num: validPAN,
      manager_id,
      created_at: now,
      updated_at: now,
      is_active: true
    });

    res.json({ message: 'User  created successfully', user_id });
  } catch (err) {
    next(err);
  }
}

async function getUsers(req, res, next) {
  try {
    const filters = {};
    const { user_id, mob_num, manager_id } = req.body;

    if (user_id) filters.user_id = user_id;
    if (mob_num) filters.mob_num = mob_num;
    if (manager_id) filters.manager_id = manager_id;

    const users = await userModel.getUsers(filters);
    res.json({ users });
  } catch (err) {
    next(err);
  }
}

async function deleteUser (req, res, next) {
  try {
    const { user_id, mob_num } = req.body;

    if (!user_id && !mob_num) {
      return res.status(400).json({ error: 'user_id or mob_num is required' });
    }

    await userModel.deleteUser ({ user_id, mob_num });
    res.json({ message: 'User  deleted successfully' });
  } catch (err) {
    if (err.message === 'User  not found') {
      res.status(404).json({ error: 'User  not found' });
    } else {
      next(err);
    }
  }
}

async function updateUser (req, res, next) {
  try {
    const { user_ids, update_data } = req.body;

    if (!user_ids || !Array.isArray(user_ids) || user_ids.length === 0) {
      return res.status(400).json({ error: 'user_ids array is required' });
    }
    if (!update_data || typeof update_data !== 'object') {
      return res.status(400).json({ error: 'update_data object is required' });
    }

    if (update_data.full_name && !validateFullName(update_data.full_name)) {
      return res.status(400).json({ error: 'Invalid full_name' });
    }
    if (update_data.mob_num) {
      const normalizedMob = validateMobileNumber(update_data.mob_num);
      if (!normalizedMob) {
        return res.status(400).json({ error: 'Invalid mob_num' });
      }
      update_data.mob_num = normalizedMob;
    }
    if (update_data.pan_num) {
      const validPAN = validatePAN(update_data.pan_num);
      if (!validPAN) {
        return res.status(400).json({ error: 'Invalid pan_num' });
      }
      update_data.pan_num = validPAN;
    }
    if (update_data.manager_id) {
      const isManagerValid = await managerModel.isManagerActive(update_data.manager_id);
      if (!isManagerValid) {
        return res.status(400).json({ error: 'Invalid or inactive manager_id' });
      }
    }

    if (Object.keys(update_data).length === 1 && update_data.manager_id) {
      for (const user_id of user_ids) {
        await userModel.deactivateUser (user_id);

        const users = await userModel.getUsers({ user_id });
        if (users.length === 0) continue;
        const oldUser  = users[0];

        const newUser  = {
          user_id: uuidv4(),
          full_name: oldUser .full_name,
          mob_num: oldUser .mob_num,
          pan_num: oldUser .pan_num,
          manager_id: update_data.manager_id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          is_active: true
        };
        await userModel.createUser (newUser );
      }
      return res.json({ message: 'Manager updated for users successfully' });
    }

    for (const user_id of user_ids) {
      await userModel.updateUser (user_id, update_data);
    }

    res.json({ message: 'Users updated successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createUser ,
  getUsers,
  deleteUser ,
  updateUser 
};