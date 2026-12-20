const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/items', require('./items.routes'));
router.use('/requests', require('./requests.routes'));
router.use('/borrowings', require('./borrowings.routes'));
router.use('/admin', require('./admin.routes'));

module.exports = router;