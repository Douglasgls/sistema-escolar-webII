import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ArquivoGerenciador from './components/gerenciador';
import AlunosPage from './components/aluno/AlunosPage';
import DisciplinasPage from './components/disciplina/DisciplinasPage';
import ConsultaMatriculaPage from './components/disciplina/ConsultaMatriculaPage';

function App() {
  return (
    <Router>
      <div className="App">
        <main>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/cadastrar" element={<Register />} />

            <Route path="/gerenciador" element={<ArquivoGerenciador />} />   

            <Route path="alunos" element={<AlunosPage />} />

            <Route path='disciplinas' element={<DisciplinasPage />}   /> 

            <Route path="/consultar-matricula" element={<ConsultaMatriculaPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;