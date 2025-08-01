import React, { useState, useEffect } from 'react';

const initialState = {
  nome: '',
  endereco: '',
  dataNascimento: '',
  cpf: '',
  matricula: '',
  telefone: '',
  email: '',
  curso: '',
  disciplinas: []
};

const CadastroAlunoModal = ({ isOpen, onClose, onSave, alunoInicial }) => {
  const [aluno, setAluno] = useState(initialState);
  
  useEffect(() => {
    if (isOpen) {
      if (alunoInicial) {
        const dataFormatada = alunoInicial.dataNascimento
          ? new Date(alunoInicial.dataNascimento).toISOString().split('T')[0]
          : '';
          
        setAluno({ ...alunoInicial, dataNascimento: dataFormatada });
      } else {
        setAluno(initialState);
      }
    }
  }, [alunoInicial, isOpen]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setAluno(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(aluno);
  };

  if (!isOpen) {
    return null;
  }

  const modalTitle = alunoInicial ? "Editar Aluno" : "Cadastrar Novo Aluno";

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <form onSubmit={handleSubmit}>
          <h2>{modalTitle}</h2>
          <div className="form-grid">
            <input name="nome" value={aluno.nome} onChange={handleChange} placeholder="Nome Completo" required />
            <input name="email" type="email" value={aluno.email} onChange={handleChange} placeholder="E-mail" required />
            <input name="cpf" value={aluno.cpf} onChange={handleChange} placeholder="CPF (xxx.xxx.xxx-xx)" required />
            <input name="matricula" value={aluno.matricula} onChange={handleChange} placeholder="Matrícula" required />
            <input name="telefone" value={aluno.telefone} onChange={handleChange} placeholder="Telefone" />
            <input name="dataNascimento" type="date" value={aluno.dataNascimento} onChange={handleChange} placeholder="Data de Nascimento" />
            <input name="curso" value={aluno.curso} onChange={handleChange} placeholder="Curso" required />
            <input name="endereco" value={aluno.endereco} onChange={handleChange} placeholder="Endereço" />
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

export default CadastroAlunoModal;