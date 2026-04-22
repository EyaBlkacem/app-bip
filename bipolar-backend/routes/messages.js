const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/messagesController');
const { authMiddleware } = require('../middlewares/auth');

router.use(authMiddleware);
router.get('/unread-count',          ctrl.unreadCount);
router.get('/conversation/:userId',  ctrl.getConversation);
router.get('/',                      ctrl.getInbox);
router.post('/',                     ctrl.send);

module.exports = router;
