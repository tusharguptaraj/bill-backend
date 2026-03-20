const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/bill.controller');
router.post('/create',  auth, c.createBill);
router.get('/history',  auth, c.getHistory);
router.get('/:id',      auth, c.getBillById);
module.exports = router;