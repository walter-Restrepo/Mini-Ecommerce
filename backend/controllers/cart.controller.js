const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
      .populate('items.product');
    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener carrito', err });
  }
};

exports.addItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });
    const index = cart.items.findIndex(
      i => i.product.toString() === productId
    );
    if (index > -1) {
      cart.items[index].quantity += quantity || 1;
    } else {
      cart.items.push({ product: productId, quantity: quantity || 1 });
    }
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al agregar al carrito', err });
  }
};

exports.removeItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ mensaje: 'Carrito no encontrado' });
    cart.items = cart.items.filter(
      i => i.product.toString() !== req.params.productId
    );
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar del carrito', err });
  }
};

exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user.id });
    const item = cart.items.find(
      i => i.product.toString() === req.params.productId
    );
    if (!item) return res.status(404).json({ mensaje: 'Item no encontrado' });
    item.quantity = quantity;
    await cart.save();
    const populated = await cart.populate('items.product');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar cantidad', err });
  }
};

exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });
    res.json({ mensaje: 'Carrito vaciado', items: [] });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al vaciar carrito', err });
  }
};