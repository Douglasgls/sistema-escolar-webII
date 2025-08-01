const mongoose = require('mongoose');

const AlunoSchema = new mongoose.Schema({
  nome: String,
  endereco: String,
  dataNascimento: Date,
  cpf: String,
  matricula: String,
  telefone: String,
  email: String,
  curso: String,
  disciplinas: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Disciplina' }]
});

module.exports = mongoose.model('Aluno', AlunoSchema);
