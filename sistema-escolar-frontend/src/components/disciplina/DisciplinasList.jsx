// src/components/Disciplinas/DisciplinasList.js

import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import './DisciplinasPage.css';

const DisciplinasList = ({ disciplinas, onEdit, onDelete }) => {
  return (
    <table className="disciplinas-table">
      <thead>
        <tr>
          <th>Nome da Disciplina</th>
          <th>Carga Horária</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {disciplinas.length > 0 ? (
          disciplinas.map(disciplina => (
            <tr key={disciplina._id}>
              <td>{disciplina.nome}</td>
              <td>{disciplina.cargaHoraria} horas</td>
              <td className="actions-cell">
                <button onClick={() => onEdit(disciplina._id)} className="icon-btn edit-btn">
                  <FaEdit />
                </button>
                <button onClick={() => onDelete(disciplina._id)} className="icon-btn delete-btn">
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3" style={{ textAlign: 'center' }}>Nenhuma disciplina encontrada.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default DisciplinasList;