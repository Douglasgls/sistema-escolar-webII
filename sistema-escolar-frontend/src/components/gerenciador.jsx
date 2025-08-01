import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './gerenciador.css'; 

function ArquivoGerenciador() {
 const navigate = useNavigate(); 

 return (
   <div className="container">
     <h1 className="title">Bem vindo</h1>
     <div className="buttons-container">
       <button className="button" onClick={() => navigate('/alunos')}>
         Alunos
       </button>
       <button className="button" onClick={() => navigate('/disciplinas')}>
         Disciplinas
        </button>
        <button className="button" onClick={() => navigate('/consultar-matricula')}>
         Consultar Disciplinas do Aluno
        </button>
     </div>
   </div>
 );
}

export default ArquivoGerenciador;