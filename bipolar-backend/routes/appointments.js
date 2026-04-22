const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/appointmentsController');
const { authMiddleware, requireRole } = require('../middlewares/auth');

router.use(authMiddleware);

router.get('/',     ctrl.getAll);
router.get('/:id',  ctrl.getOne);
router.post('/',    ctrl.create);
router.put('/:id',  ctrl.update);
router.delete('/:id', requireRole('admin', 'doctor'), ctrl.remove);

module.exports = router;
