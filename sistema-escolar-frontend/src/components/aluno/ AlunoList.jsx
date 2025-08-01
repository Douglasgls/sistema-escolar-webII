import React from 'react';
import { FaEdit, FaTrash, FaBook } from 'react-icons/fa';
import './AlunosPage.css'; 

const AlunosList = ({ alunos, onEdit, onDelete, onViewDisciplinas }) => {
  return (
    <table className="alunos-table">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Matrícula</th>
          <th>Curso</th>
          <th>Email</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {alunos.length > 0 ? (
          alunos.map(aluno => (
            <tr key={aluno._id}>
              <td>{aluno.nome}</td>
              <td>{aluno.matricula}</td>
              <td>{aluno.curso}</td>
              <td>{aluno.email}</td>
              <td className="actions-cell">
                <button onClick={() => onEdit(aluno._id)} className="icon-btn edit-btn">
                  <FaEdit />
                </button>
                <button onClick={() => onDelete(aluno._id)} className="icon-btn delete-btn">
                  <FaTrash />
                </button>
                <button onClick={() => onViewDisciplinas(aluno._id)} className="icon-btn disciplinas-btn">
                  <FaBook />
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" style={{ textAlign: 'center' }}>Nenhum aluno encontrado.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default AlunosList;