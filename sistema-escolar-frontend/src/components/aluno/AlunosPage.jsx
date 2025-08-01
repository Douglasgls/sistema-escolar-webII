// import React, { useState, useEffect } from 'react';
// import './AlunosPage.css';
// import AlunosList from '../aluno/ AlunoList';
// import CadastroAlunoModal from './CadastroAluno';
// import GerenciarDisciplinasModal from '../aluno/GerenciarDisciplinasModal';

// const AlunosPage = () => {
//   const [alunos, setAlunos] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const AlunosPage = () => {
//   const [isGerenciarModalOpen, setIsGerenciarModalOpen] = useState(false);
//   const [alunoSelecionado, setAlunoSelecionado] = useState(null);

//   const handleDisciplinas = (alunoId) => {
//     const aluno = alunos.find(a => a._id === alunoId);
//     if (aluno) {
//       setAlunoSelecionado(aluno);
//       setIsGerenciarModalOpen(true);
//     }
//   };
  
//   const handleCloseGerenciarModal = () => {
//     setIsGerenciarModalOpen(false);
//     fetchAlunos(); 
//   }


//   return (
//     <div className="alunos-container">

//       <GerenciarDisciplinasModal 
//         isOpen={isGerenciarModalOpen}
//         onClose={handleCloseGerenciarModal}
//         aluno={alunoSelecionado}
//       />
      
//       <AlunosList 
//         alunos={alunos}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//         onViewDisciplinas={handleDisciplinas} 
//       />
      
//     </div>
//   );
// };


//   const [alunoParaEditar, setAlunoParaEditar] = useState(null);

//   const fetchAlunos = async () => {
//     setIsLoading(true);
//     try {
//       const token = localStorage.getItem('authToken');
//       const response = await fetch('http://localhost:5000/api/alunos/', {
//         headers: { 'Authorization': `Bearer ${token}` },
//       });
//       if (!response.ok) throw new Error('Falha ao buscar dados dos alunos.');
//       const data = await response.json();
//       setAlunos(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAlunos();
//   }, []);

//   const handleSaveAluno = async (alunoData) => {
//     const isEditing = alunoParaEditar !== null;
//     const url = isEditing
//       ? `http://localhost:5000/api/alunos/${alunoParaEditar._id}`
//       : 'http://localhost:5000/api/alunos';
//     const method = isEditing ? 'PUT' : 'POST';

//     try {
//       const token = localStorage.getItem('authToken');
//       const response = await fetch(url, {
//         method: method,
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: JSON.stringify(alunoData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || `Falha ao ${isEditing ? 'atualizar' : 'criar'} aluno.`);
//       }

//       setIsModalOpen(false);
//       setAlunoParaEditar(null); 
//       fetchAlunos();
//       alert(`Aluno ${isEditing ? 'atualizado' : 'criado'} com sucesso!`);

//     } catch (err) {
//       alert(`Erro: ${err.message}`);
//     }
//   };

//   const handleEdit = (alunoId) => {
//     const aluno = alunos.find(a => a._id === alunoId);
//     if (aluno) {
//       setAlunoParaEditar(aluno);
//       setIsModalOpen(true);
//     }
//   };

//   const handleDelete = async (alunoId) => {
//     if (!window.confirm("Você tem certeza que deseja apagar este aluno?")) {
//       return;
//     }

//     try {
//       const token = localStorage.getItem('authToken');
//       const response = await fetch(`http://localhost:5000/api/alunos/${alunoId}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Falha ao apagar o aluno.');
//       }

//       fetchAlunos(); 
//       alert('Aluno apagado com sucesso!');

//     } catch (err) {
//       alert(`Erro: ${err.message}`);
//     }
//   };

//   const handleDisciplinas = (alunoId) => {
//     console.log("Ver disciplinas do aluno:", alunoId);
//   };
  
//   const handleOpenModalCriar = () => {
//     setAlunoParaEditar(null); 
//     setIsModalOpen(true);
//   }
  
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setAlunoParaEditar(null); 
//   }

//   return (
//     <div className="alunos-container">
//       <CadastroAlunoModal
//         isOpen={isModalOpen}
//         onClose={handleCloseModal}
//         onSave={handleSaveAluno}
//         alunoInicial={alunoParaEditar} 
//       />

//       <header className="alunos-header">
//         <h1>Alunos</h1>
//         <button className="add-button" onClick={handleOpenModalCriar}>
//           <span className="add-icon">+</span> Novo Aluno
//         </button>
//       </header>

//       <main className="lista-alunos-container">
//         {isLoading && <p>Carregando alunos...</p>}
//         {error && <p className="error-message">{error}</p>}
//         {!isLoading && !error && (
//           <AlunosList
//             alunos={alunos}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             onViewDisciplinas={handleDisciplinas}
//           />
//         )}
//       </main>
//     </div>
//   );
// };


// export default AlunosPage;

import React, { useState, useEffect } from 'react';
import './AlunosPage.css';
// Corrija o caminho do import se necessário, removendo o espaço
import AlunosList from '../aluno/ AlunoList'; 
import CadastroAlunoModal from './CadastroAluno';
import GerenciarDisciplinasModal from '../aluno/GerenciarDisciplinasModal';

// 1. Defina o componente APENAS UMA VEZ
const AlunosPage = () => {
  // === ESTADOS PARA ALUNOS (CRIAR/EDITAR) ===
  const [alunos, setAlunos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alunoParaEditar, setAlunoParaEditar] = useState(null);
  
  // === ESTADOS PARA GERENCIAR DISCIPLINAS ===
  // 2. Mova os estados do modal de disciplinas para cá
  const [isGerenciarModalOpen, setIsGerenciarModalOpen] = useState(false);
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);

  // === FUNÇÕES DE LÓGICA ===
  const fetchAlunos = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/alunos/', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Falha ao buscar dados dos alunos.');
      const data = await response.json();
      setAlunos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlunos();
  }, []);

  const handleSaveAluno = async (alunoData) => {
    // ... sua função handleSaveAluno (está correta)
    const isEditing = alunoParaEditar !== null;
    const url = isEditing
      ? `http://localhost:5000/api/alunos/${alunoParaEditar._id}`
      : 'http://localhost:5000/api/alunos';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(alunoData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Falha ao ${isEditing ? 'atualizar' : 'criar'} aluno.`);
      }

      setIsModalOpen(false);
      setAlunoParaEditar(null); 
      fetchAlunos();
      alert(`Aluno ${isEditing ? 'atualizado' : 'criado'} com sucesso!`);

    } catch (err) {
      alert(`Erro: ${err.message}`);
    }
  };

  const handleEdit = (alunoId) => {
    const aluno = alunos.find(a => a._id === alunoId);
    if (aluno) {
      setAlunoParaEditar(aluno);
      setIsModalOpen(true);
    }
  };

  const handleDelete = async (alunoId) => {
    // ... sua função handleDelete (está correta)
    if (!window.confirm("Você tem certeza que deseja apagar este aluno?")) {
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`http://localhost:5000/api/alunos/${alunoId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Falha ao apagar o aluno.');
      }

      fetchAlunos(); 
      alert('Aluno apagado com sucesso!');

    } catch (err) {
      alert(`Erro: ${err.message}`);
    }
  };
  
  // 3. Use APENAS a versão da função que abre o modal. Remova a outra.
  const handleDisciplinas = (alunoId) => {
    const aluno = alunos.find(a => a._id === alunoId);
    if (aluno) {
      setAlunoSelecionado(aluno);
      setIsGerenciarModalOpen(true);
    }
  };

  // === FUNÇÕES PARA CONTROLE DOS MODAIS ===
  const handleOpenModalCriar = () => {
    setAlunoParaEditar(null); 
    setIsModalOpen(true);
  }
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setAlunoParaEditar(null); 
  }
  
  const handleCloseGerenciarModal = () => {
    setIsGerenciarModalOpen(false);
    fetchAlunos(); 
  }

  // 4. Unifique todo o JSX em um único return
  return (
    <div className="alunos-container">
      {/* Modal de Criar/Editar Aluno */}
      <CadastroAlunoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveAluno}
        alunoInicial={alunoParaEditar} 
      />
      {/* Modal de Gerenciar Disciplinas */}
      <GerenciarDisciplinasModal 
        isOpen={isGerenciarModalOpen}
        onClose={handleCloseGerenciarModal}
        aluno={alunoSelecionado}
      />

      <header className="alunos-header">
        <h1>Alunos</h1>
        <button className="add-button" onClick={handleOpenModalCriar}>
          <span className="add-icon">+</span> Novo Aluno
        </button>
      </header>

      <main className="lista-alunos-container">
        {isLoading && <p>Carregando alunos...</p>}
        {error && <p className="error-message">{error}</p>}
        {!isLoading && !error && (
          <AlunosList
            alunos={alunos}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewDisciplinas={handleDisciplinas} // Agora está conectado à função correta!
          />
        )}
      </main>
    </div>
  );
};

export default AlunosPage;