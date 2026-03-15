const User   = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ mensaje: 'El email ya está registrado' });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hash, role });
    res.status(201).json({ mensaje: 'Usuario creado correctamente', user });
  } 
  catch (err) {
    res.status(500).json({ mensaje: 'Error al registrar usuario', err });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ mensaje: 'Usuario no encontrado' });

    const valido = await bcrypt.compare(password, user.password);
    if (!valido) return res.status(401).json({ mensaje: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: user._id, name: user.name, role: user.role },

      process.env.JWT_SECRET, 
      { expiresIn: '8h' }
    );
    res.json({ token, user: { id: user._id, name: user.name, role: user.role } });

  } catch (err) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', err });
  }
};