const mongoose = require('mongoose');

const DisciplinaSchema = new mongoose.Schema({
  nome: String,
  cargaHoraria: Number
});

module.exports = mongoose.model('Disciplina', DisciplinaSchema);
