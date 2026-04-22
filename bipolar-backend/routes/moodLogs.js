const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/moodLogsController');
const { authMiddleware } = require('../middlewares/auth');

router.use(authMiddleware);
router.get('/',  ctrl.getAll);
router.post('/', ctrl.create);

module.exports = router;
