const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/usersController');
const { authMiddleware, requireRole } = require('../middlewares/auth');

router.use(authMiddleware);
router.get('/',    requireRole('admin'), ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.put('/:id', ctrl.update);
router.delete('/:id', requireRole('admin'), ctrl.remove);

module.exports = router;
