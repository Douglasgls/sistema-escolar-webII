const User = require('../models/user');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, senha } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ erro: 'Email ou senha inválidos' });

    const senhaValida = await user.compararSenha(senha);
    if (!senhaValida) return res.status(401).json({ erro: 'Email ou senha inválidos' });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ erro: 'Erro no login', detalhes: err });
  }
};

exports.cadastrar = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExistente = await User.findOne({ email });
    if (userExistente) return res.status(400).json({ erro: 'Email já cadastrado' });

    const user = new User({ email, password });
    await user.save();

    res.status(201).json({ mensagem: 'Usuário criado com sucesso' });
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao cadastrar usuário', detalhes: err });
  }
};
