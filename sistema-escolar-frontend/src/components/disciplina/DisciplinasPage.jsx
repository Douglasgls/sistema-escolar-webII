// src/pages/DisciplinasPage.js

import React, { useState, useEffect } from 'react';
import './DisciplinasPage.css';
import DisciplinasList from '../../components/disciplina/DisciplinasList';
import CadastroDisciplinaModal from '../../components/disciplina/CadastroDisciplinaModal';

const DisciplinasPage = () => {
  const [disciplinas, setDisciplinas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [disciplinaParaEditar, setDisciplinaParaEditar] = useState(null);

  const fetchDisciplinas = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/disciplinas', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Falha ao buscar dados das disciplinas.');
      const data = await response.json();
      setDisciplinas(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDisciplinas();
  }, []);

  const handleSaveDisciplina = async (disciplinaData) => {
    const isEditing = disciplinaParaEditar !== null;
    const url = isEditing
      ? `http://localhost:5000/api/disciplinas/${disciplinaParaEditar._id}`
      : 'http://localhost:5000/api/disciplinas';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(disciplinaData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Falha ao ${isEditing ? 'atualizar' : 'criar'} disciplina.`);
      }

      handleCloseModal();
      fetchDisciplinas();
      alert(`Disciplina ${isEditing ? 'atualizada' : 'criada'} com sucesso!`);
    } catch (err) {
      alert(`Erro: ${err.message}`);
    }
  };

  const handleEdit = (disciplinaId) => {
    const disciplina = disciplinas.find(d => d._id === disciplinaId);
    if (disciplina) {
      setDisciplinaParaEditar(disciplina);
      setIsModalOpen(true);
    }
  };

  const handleDelete = async (disciplinaId) => {
    if (!window.confirm("Você tem certeza que deseja apagar esta disciplina?")) {
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`http://localhost:5000/api/disciplinas/${disciplinaId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Falha ao apagar a disciplina.');
      
      fetchDisciplinas();
      alert('Disciplina apagada com sucesso!');
    } catch (err) {
      alert(`Erro: ${err.message}`);
    }
  };

  const handleOpenModalCriar = () => {
    setDisciplinaParaEditar(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setDisciplinaParaEditar(null);
  };

  return (
    <div className="disciplinas-container">
      <CadastroDisciplinaModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveDisciplina}
        disciplinaInicial={disciplinaParaEditar}
      />

      <header className="disciplinas-header">
        <h1>Disciplinas</h1>
        <button className="add-button" onClick={handleOpenModalCriar}>
          <span className="add-icon">+</span> Nova Disciplina
        </button>
      </header>

      <main className="lista-disciplinas-container">
        {isLoading && <p>Carregando disciplinas...</p>}
        {error && <p className="error-message">{error}</p>}
        {!isLoading && !error && (
          <DisciplinasList
            disciplinas={disciplinas}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
};

export default DisciplinasPage;