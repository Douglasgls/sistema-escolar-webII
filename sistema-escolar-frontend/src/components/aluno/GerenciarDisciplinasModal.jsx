// src/components/Alunos/GerenciarDisciplinasModal.js

import React, { useState, useEffect } from 'react';
import './AlunosPage.css'; // Reutilizando o CSS

const GerenciarDisciplinasModal = ({ isOpen, onClose, aluno }) => {
  const [todasDisciplinas, setTodasDisciplinas] = useState([]);
  const [disciplinasDoAluno, setDisciplinasDoAluno] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Efeito para carregar todas as disciplinas quando o modal abre
  useEffect(() => {
    if (isOpen) {
      const fetchTodasDisciplinas = async () => {
        setIsLoading(true);
        try {
          const token = localStorage.getItem('authToken');
          const response = await fetch('http://localhost:5000/api/disciplinas', {
            headers: { 'Authorization': `Bearer ${token}` },
          });
          if (!response.ok) throw new Error('Falha ao buscar disciplinas.');
          const data = await response.json();
          setTodasDisciplinas(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      };

      fetchTodasDisciplinas();
      // Inicializa as disciplinas do aluno com base na prop recebida
      setDisciplinasDoAluno(aluno?.disciplinas.map(d => d._id) || []);
    }
  }, [isOpen, aluno]);

  const handleAlocar = async (idDisciplina) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/alunos/alocar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ idAluno: aluno._id, idDisciplina }),
      });
      if (!response.ok) throw new Error('Falha ao alocar disciplina.');
      
      // Atualiza o estado local para refletir a mudança instantaneamente
      setDisciplinasDoAluno([...disciplinasDoAluno, idDisciplina]);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDesalocar = async (idDisciplina) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/alunos/desalocar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ idAluno: aluno._id, idDisciplina }),
      });
      if (!response.ok) throw new Error('Falha ao desalocar disciplina.');

      // Atualiza o estado local
      setDisciplinasDoAluno(disciplinasDoAluno.filter(id => id !== idDisciplina));
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content large">
        <h2>Gerenciar Disciplinas de: {aluno?.nome}</h2>
        {isLoading && <p>Carregando disciplinas...</p>}
        {error && <p className="error-message">{error}</p>}
        
        <ul className="disciplina-gerenciamento-list">
          {todasDisciplinas.map(disciplina => {
            const isAlocada = disciplinasDoAluno.includes(disciplina._id);
            return (
              <li key={disciplina._id} className="disciplina-gerenciamento-item">
                <span>{disciplina.nome} ({disciplina.cargaHoraria}h)</span>
                {isAlocada ? (
                  <button onClick={() => handleDesalocar(disciplina._id)} className="btn-desalocar">
                    Desalocar
                  </button>
                ) : (
                  <button onClick={() => handleAlocar(disciplina._id)} className="btn-alocar">
                    Alocar
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="modal-actions">
          <button type="button" onClick={onClose} className="btn-cancel">Fechar</button>
        </div>
      </div>
    </div>
  );
};

export default GerenciarDisciplinasModal;