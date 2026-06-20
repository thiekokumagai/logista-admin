import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { LogOut, DollarSign, ArrowUpCircle, ArrowDownCircle, Target, Activity } from 'lucide-react';
import { format } from 'date-fns';
import api from '../api';
import './dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [summary, setSummary] = useState({ currentBalance: 0, committedCash: 0, freeCash: 0, projectedBalance: 0 });
  const [transactions, setTransactions] = useState<any[]>([]);
  const [projectionData, setProjectionData] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'EXPENSE',
    status: 'PENDING',
    dueDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [profileRes, summaryRes, transRes, projRes] = await Promise.all([
        api.get('/auth/me'),
        api.get('/transactions/summary'),
        api.get('/transactions'),
        api.get('/transactions/projection')
      ]);
      setUser(profileRes.data);
      setSummary(summaryRes.data);
      setTransactions(transRes.data);
      setProjectionData(projRes.data);
    } catch (err) {
      localStorage.removeItem('token');
      navigate('/login');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    navigate('/login');
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/transactions', {
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ description: '', amount: '', type: 'EXPENSE', status: 'PENDING', dueDate: new Date().toISOString().split('T')[0] });
      fetchData(); // Refresh
    } catch (error) {
      alert('Erro ao salvar transação.');
    }
  };

  const handleMarkAsPaid = async (id: string, currentStatus: string) => {
    try {
      await api.put(`/transactions/${id}`, {
        status: currentStatus === 'PENDING' ? 'PAID' : 'PENDING'
      });
      fetchData();
    } catch (error) {
      alert('Erro ao atualizar transação.');
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 style={{ color: 'var(--primary-color)' }}>CFO Fácil</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate('/simulator')} className="btn" style={{ width: 'auto', backgroundColor: '#e2e8f0', color: 'var(--primary-color)', border: '1px solid var(--primary-color)' }}>
            <Activity size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
            Inteligência CFO
          </button>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>{user?.email}</span>
          <button onClick={handleLogout} className="btn" style={{ width: 'auto', backgroundColor: 'var(--error)' }}>
            <LogOut size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
            Sair
          </button>
        </div>
      </header>

      <div className="summary-cards">
        <div className="card">
          <div className="card-title">Saldo Atual (Caixa)</div>
          <div className={`card-value ${summary.currentBalance >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(summary.currentBalance)}
          </div>
          <DollarSign size={24} color="var(--primary-color)" />
        </div>
        
        <div className="card">
          <div className="card-title">A Receber (Livre)</div>
          <div className="card-value positive">
            {formatCurrency(summary.freeCash)}
          </div>
          <ArrowUpCircle size={24} color="var(--secondary-color)" />
        </div>

        <div className="card">
          <div className="card-title">A Pagar (Comprometido)</div>
          <div className="card-value negative">
            {formatCurrency(summary.committedCash)}
          </div>
          <ArrowDownCircle size={24} color="var(--error)" />
        </div>

        <div className="card" style={{ border: '2px solid var(--primary-color)' }}>
          <div className="card-title">Projeção Final</div>
          <div className={`card-value ${summary.projectedBalance >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(summary.projectedBalance)}
          </div>
          <Target size={24} color="var(--primary-color)" />
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <h2 className="section-title">Projeção de Fluxo de Caixa (Próximos 6 meses)</h2>
        <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={projectionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" tickFormatter={(value) => `R$ ${value}`} />
              <Tooltip formatter={(value: any) => formatCurrency(value)} />
              <Line type="monotone" dataKey="saldo" stroke="var(--primary-color)" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="content-grid">
        <div>
          <h2 className="section-title">Últimas Transações</h2>
          <div className="transaction-list">
            {transactions.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>Nenhuma transação encontrada.</p>
            ) : (
              transactions.map(t => (
                <div key={t.id} className="transaction-item">
                  <div className="t-info">
                    <strong>{t.description}</strong>
                    <span>Vencimento: {format(new Date(t.dueDate), 'dd/MM/yyyy')}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className={`t-amount ${t.type}`}>
                      {t.type === 'EXPENSE' ? '-' : '+'} {formatCurrency(t.amount)}
                    </div>
                    <button 
                      onClick={() => handleMarkAsPaid(t.id, t.status)}
                      style={{ 
                        marginTop: '4px',
                        fontSize: '0.75rem', 
                        padding: '2px 8px', 
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        background: t.status === 'PAID' ? '#E8F5E9' : '#FFF',
                        color: t.status === 'PAID' ? '#2E7D32' : '#666',
                        cursor: 'pointer'
                      }}
                    >
                      {t.status === 'PAID' ? 'Pago' : 'Marcar Pago'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="new-transaction-card">
          <h2 className="section-title" style={{ fontSize: '1.1rem' }}>Nova Transação</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Descrição</label>
              <input required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Ex: Conta de Luz" />
            </div>
            
            <div className="form-group">
              <label>Valor (R$)</label>
              <input type="number" step="0.01" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} placeholder="0.00" />
            </div>
            
            <div className="form-group">
              <label>Tipo</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="EXPENSE">Despesa (Saída)</option>
                <option value="INCOME">Receita (Entrada)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Data de Vencimento</label>
              <input type="date" required value={formData.dueDate} onChange={e => setFormData({...formData, dueDate: e.target.value})} />
            </div>
            
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="PENDING">Pendente</option>
                <option value="PAID">Pago / Recebido</option>
              </select>
            </div>

            <button type="submit" className="btn">Adicionar</button>
          </form>
        </div>
      </div>
    </div>
  );
}
