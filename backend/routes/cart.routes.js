const router = require('express').Router();
const {getCart, addItem, removeItem, updateQuantity, clearCart } = require('../controllers/cart.controller');

const { verifyToken } = require('../middleware/auth.middleware');

router.get('/',                          verifyToken, getCart);
router.post('/add',                      verifyToken, addItem);
router.put('/update/:productId',         verifyToken, updateQuantity);
router.delete('/remove/:productId',      verifyToken, removeItem);
router.delete('/clear',                  verifyToken, clearCart);

module.exports = router;