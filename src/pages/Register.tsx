import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [formData, setFormData] = useState({
    companyName: '',
    cnpj: '',
    taxRegime: 'Simples Nacional',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await api.post('/auth/signup', formData);
      localStorage.setItem('token', response.data.access_token);
      if (response.data.refreshToken) {
        localStorage.setItem('refreshToken', response.data.refreshToken);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao registrar empresa. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Nova Empresa</h1>
        <p>Cadastre-se no CFO Fácil</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Nome da Empresa</label>
            <input 
              name="companyName"
              required 
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Sua Loja Ltda"
            />
          </div>
          
          <div className="form-group">
            <label>CNPJ</label>
            <input 
              name="cnpj"
              required 
              value={formData.cnpj}
              onChange={handleChange}
              placeholder="00.000.000/0001-00"
            />
          </div>
          
          <div className="form-group">
            <label>Regime Tributário</label>
            <select name="taxRegime" value={formData.taxRegime} onChange={handleChange}>
              <option value="Simples Nacional">Simples Nacional</option>
              <option value="Lucro Presumido">Lucro Presumido</option>
              <option value="Lucro Real">Lucro Real</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>E-mail do Administrador</label>
            <input 
              type="email" 
              name="email"
              required 
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
            />
          </div>
          
          <div className="form-group">
            <label>Senha</label>
            <input 
              type="password" 
              name="password"
              required 
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
          </div>
          
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Criar Conta'}
          </button>
        </form>
        
        <Link to="/login" className="auth-link">Já tem uma conta? Faça login</Link>
      </div>
    </div>
  );
}
