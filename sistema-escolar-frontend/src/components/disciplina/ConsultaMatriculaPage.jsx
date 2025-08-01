// src/pages/ConsultaMatriculaPage.js

import React, { useState } from 'react';
import './ConsultaMatriculaPage.css';

const ConsultaMatriculaPage = () => {
  const [matricula, setMatricula] = useState('');
  const [aluno, setAluno] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!matricula) {
      setError('Por favor, insira uma matrícula.');
      return;
    }

    setIsLoading(true);
    setError('');
    setAluno(null);

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`http://localhost:5000/api/alunos/matricula/${matricula}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.status === 404) {
        throw new Error('Nenhum aluno encontrado com esta matrícula.');
      }
      if (!response.ok) {
        throw new Error('Ocorreu um erro ao buscar o aluno.');
      }
      const data = await response.json();
      setAluno(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="consulta-container">
      <h1>Consultar Disciplinas por Matrícula</h1>
      <form onSubmit={handleSearch} className="consulta-form">
        <input
          type="text"
          value={matricula}
          onChange={(e) => setMatricula(e.target.value)}
          placeholder="Digite a matrícula do aluno"
          className="consulta-input"
        />
        <button type="submit" className="consulta-button" disabled={isLoading}>
          {isLoading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {aluno && (
        <div className="resultado-container">
          <h2>Dados do Aluno</h2>
          <p><strong>Nome:</strong> {aluno.nome}</p>
          <p><strong>Matrícula:</strong> {aluno.matricula}</p>
          <p><strong>Curso:</strong> {aluno.curso}</p>
          
          <h3 className="disciplinas-title">Disciplinas Matriculadas</h3>
          {aluno.disciplinas.length > 0 ? (
            <ul className="disciplinas-list">
              {aluno.disciplinas.map(d => (
                <li key={d._id}>{d.nome}</li>
              ))}
            </ul>
          ) : (
            <p>Este aluno não está matriculado em nenhuma disciplina.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ConsultaMatriculaPage;