const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const alunoRoutes = require('./src/routes/alunoRoutes/aluno');
const disciplinaRoutes = require('./src/routes/disciplinaRoutes/disciplina');
const authRoutes = require('./src/routes/authRoutes/auth');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/alunos', alunoRoutes);
app.use('/api/disciplinas', disciplinaRoutes);
app.use('/api/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB');
    app.listen(5000, () => console.log('Servidor rodando na porta 5000'));
  })
  .catch(err => console.error(err));
