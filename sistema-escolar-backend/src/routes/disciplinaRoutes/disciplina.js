const express = require('express');
const router = express.Router();
const disciplinaController = require('../../controllers/disciplina');

router.post('/', disciplinaController.criarDisciplina); 
router.get('/', disciplinaController.listarDisciplinas);
router.get('/:id', disciplinaController.buscarDisciplina);
router.put('/:id', disciplinaController.atualizarDisciplina);
router.delete('/:id', disciplinaController.removerDisciplina);

module.exports = router;