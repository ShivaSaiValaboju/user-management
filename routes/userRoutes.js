const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateCreateUser , validateGetUsers, validateDeleteUser , validateUpdateUser  } = require('../middlewares/validationMiddleware');

router.post('/create_user', validateCreateUser , userController.createUser );
router.post('/get_users', validateGetUsers, userController.getUsers);
router.post('/delete_user', validateDeleteUser , userController.deleteUser );
router.post('/update_user', validateUpdateUser , userController.updateUser );

module.exports = router;