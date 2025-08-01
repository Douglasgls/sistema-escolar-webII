

import React, { useState, useEffect } from 'react';
import './DisciplinasPage.css';

const initialState = {
  nome: '',
  cargaHoraria: ''
};

const CadastroDisciplinaModal = ({ isOpen, onClose, onSave, disciplinaInicial }) => {
  const [disciplina, setDisciplina] = useState(initialState);

  useEffect(() => {
    if (isOpen) {
      if (disciplinaInicial) {
        setDisciplina(disciplinaInicial);
      } else {
        setDisciplina(initialState);
      }
    }
  }, [disciplinaInicial, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDisciplina(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(disciplina);
  };

  if (!isOpen) {
    return null;
  }

  const modalTitle = disciplinaInicial ? "Editar Disciplina" : "Nova Disciplina";

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <form onSubmit={handleSubmit}>
          <h2>{modalTitle}</h2>
          <div className="form-grid-disciplina">
            <input
              name="nome"
              value={disciplina.nome}
              onChange={handleChange}
              placeholder="Nome da Disciplina"
              required
            />
            <input
              name="cargaHoraria"
              type="number"
              value={disciplina.cargaHoraria}
              onChange={handleChange}
              placeholder="Carga Horária"
              required
            />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">Cancelar</button>
            <button type="submit" className="btn-save">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CadastroDisciplinaModal;