const express = require('express');
const router = express.Router();
const alunoController = require('../../controllers/aluno');

router.post('/', alunoController.criarAluno);
router.get('/', alunoController.listarAlunos);
router.get('/:id', alunoController.buscarAluno);
router.put('/:id', alunoController.atualizarAluno);
router.delete('/:id', alunoController.removerAluno);

router.post('/alocar', alunoController.alocarDisciplina);
router.post('/desalocar', alunoController.desalocarDisciplina);

router.get('/matricula/:matricula', alunoController.buscarPorMatricula);

module.exports = router;