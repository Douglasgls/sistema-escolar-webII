const Aluno = require('../models/student');

// ✅ Criar novo aluno
exports.criarAluno = async (req, res) => {
  try {
    const aluno = new Aluno(req.body);
    await aluno.save();
    res.status(201).json(aluno);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao criar aluno', detalhes: err });
  }
};

// ✅ Listar todos os alunos
exports.listarAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.find().populate('disciplinas');
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar alunos', detalhes: err });
  }
};

// ✅ Buscar aluno por ID
exports.buscarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findById(req.params.id).populate('disciplinas');
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar aluno', detalhes: err });
  }
};

// ✅ Atualizar aluno
exports.atualizarAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao atualizar aluno', detalhes: err });
  }
};

// ✅ Remover aluno
exports.removerAluno = async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndDelete(req.params.id);
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json({ mensagem: 'Aluno removido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao remover aluno', detalhes: err });
  }
};

// ✅ Alocar disciplina
exports.alocarDisciplina = async (req, res) => {
  try {
    const { idAluno, idDisciplina } = req.body;
    const aluno = await Aluno.findById(idAluno);
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });

    if (!aluno.disciplinas.includes(idDisciplina)) {
      aluno.disciplinas.push(idDisciplina);
      await aluno.save();
    }

    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao alocar disciplina', detalhes: err });
  }
};

// ✅ Desalocar disciplina
exports.desalocarDisciplina = async (req, res) => {
  try {
    const { idAluno, idDisciplina } = req.body;
    const aluno = await Aluno.findById(idAluno);
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });

    aluno.disciplinas = aluno.disciplinas.filter(
      d => d.toString() !== idDisciplina
    );
    await aluno.save();

    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao desalocar disciplina', detalhes: err });
  }
};

exports.buscarPorMatricula = async (req, res) => {
  try {
    const aluno = await Aluno.findOne({ matricula: req.params.matricula }).populate('disciplinas');
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar aluno por matrícula', detalhes: err });
  }
};