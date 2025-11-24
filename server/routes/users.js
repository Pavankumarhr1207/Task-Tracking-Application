const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usersController');

router.get('/', ctrl.getUsers);
router.post('/', ctrl.createUser);

module.exports = router;
