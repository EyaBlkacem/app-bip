const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/reportsController');
const { authMiddleware, requireRole } = require('../middlewares/auth');

router.use(authMiddleware);
router.get('/',    ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/',   requireRole('admin', 'doctor'), ctrl.create);
router.delete('/:id', requireRole('admin'), ctrl.remove);

module.exports = router;
