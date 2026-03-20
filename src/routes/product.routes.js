const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/product.controller');
router.get('/',           auth, c.getAll);
router.get('/enabled',    auth, c.getEnabled);
router.post('/',          auth, c.create);
router.put('/:id',        auth, c.update);
router.patch('/:id/toggle', auth, c.toggle);
module.exports = router;