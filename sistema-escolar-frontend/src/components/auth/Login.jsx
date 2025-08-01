import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../auth/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Se a resposta não for OK, lança um erro com a mensagem da API
        throw new Error(data.message || 'Falha ao fazer login.');
      }

      // Se o login for bem-sucedido
      localStorage.setItem('authToken', data.token);
      setSuccessMessage('Login bem-sucedido! Redirecionando...');

      // Redireciona para /gerenciador após 2 segundos
      setTimeout(() => {
        navigate('/gerenciador');
      }, 2000); // Reduzi para 2 segundos para uma melhor experiência

    } catch (err) {
      setError(err.message);
      setIsLoading(false); // Para o loading em caso de erro
    }
    // O finally foi removido para não parar o loading antes do redirect
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {/* Área para exibir mensagens de erro ou sucesso */}
        {error && <p className="error-message">{error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
            disabled={isLoading}
          />
        </div>
        <div className="input-group">
          <label htmlFor="senha">Senha</label>
          <input
            type="password"
            id="senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="********"
            required
            disabled={isLoading}
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Entrando...' : 'Entrar'}
        </button>

        <div className="register-link">
          <p>Não tem uma conta? <Link to="/cadastrar">Cadastre-se</Link></p>
        </div>
      </form>
    </div>
  );
};

export default Login;