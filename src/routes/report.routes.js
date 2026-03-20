const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/report.controller');
router.get('/today', auth, c.getToday);
router.get('/week',  auth, c.getWeek);
router.get('/month', auth, c.getMonth);
module.exports = router;