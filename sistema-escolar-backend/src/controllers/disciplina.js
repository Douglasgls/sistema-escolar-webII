const Disciplina = require('../models/subject');

// ✅ Criar disciplina
exports.criarDisciplina = async (req, res) => {
  try {
    const disciplina = new Disciplina(req.body);
    await disciplina.save();
    res.status(201).json(disciplina);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao criar disciplina', detalhes: err });
  }
};

// ✅ Listar todas as disciplinas
exports.listarDisciplinas = async (req, res) => {
  try {
    const disciplinas = await Disciplina.find();
    res.json(disciplinas);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar disciplinas', detalhes: err });
  }
};

// ✅ Buscar disciplina por ID
exports.buscarDisciplina = async (req, res) => {
  try {
    const disciplina = await Disciplina.findById(req.params.id);
    if (!disciplina) return res.status(404).json({ erro: 'Disciplina não encontrada' });
    res.json(disciplina);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar disciplina', detalhes: err });
  }
};

// ✅ Atualizar disciplina
exports.atualizarDisciplina = async (req, res) => {
  try {
    const disciplina = await Disciplina.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!disciplina) return res.status(404).json({ erro: 'Disciplina não encontrada' });
    res.json(disciplina);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao atualizar disciplina', detalhes: err });
  }
};

// ✅ Remover disciplina
exports.removerDisciplina = async (req, res) => {
  try {
    const disciplina = await Disciplina.findByIdAndDelete(req.params.id);
    if (!disciplina) return res.status(404).json({ erro: 'Disciplina não encontrada' });
    res.json({ mensagem: 'Disciplina removida com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao remover disciplina', detalhes: err });
  }
};
