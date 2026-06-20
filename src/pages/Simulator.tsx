import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ArrowLeft, Calculator, Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

export default function Simulator() {
  const navigate = useNavigate();
  const [scoreData, setScoreData] = useState<{ score: number; status: string } | null>(null);
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [installments, setInstallments] = useState('');
  const [simulationResult, setSimulationResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchScore();
  }, []);

  const fetchScore = async () => {
    try {
      const response = await api.get('/financial-health/score');
      setScoreData(response.data);
    } catch (error) {
      console.error('Erro ao buscar score', error);
    }
  };

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post('/financial-health/simulate-purchase', {
        purchaseAmount: parseFloat(purchaseAmount),
        installments: parseInt(installments, 10),
      });
      setSimulationResult(response.data);
    } catch (error) {
      console.error('Erro ao simular', error);
      alert('Erro ao realizar a simulação.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const renderStatusIcon = (status: string) => {
    if (status === 'Verde') return <CheckCircle size={32} color="var(--success)" />;
    if (status === 'Amarelo') return <AlertTriangle size={32} color="#f59e0b" />;
    return <XCircle size={32} color="var(--error)" />;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header" style={{ justifyContent: 'flex-start', gap: '1rem' }}>
        <button className="btn" style={{ width: 'auto', backgroundColor: '#e2e8f0', color: '#333' }} onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} />
          Voltar
        </button>
        <h1 style={{ color: 'var(--primary-color)' }}>Inteligência CFO</h1>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {/* Score Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Activity size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#666' }}>Termômetro da Empresa</h2>
          {scoreData ? (
            <>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>
                {scoreData.score}/100
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {renderStatusIcon(scoreData.status)}
                <span style={{ 
                  color: scoreData.status === 'Verde' ? 'var(--success)' : 
                         scoreData.status === 'Amarelo' ? '#f59e0b' : 'var(--error)' 
                }}>
                  Status: {scoreData.status}
                </span>
              </div>
              <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
                {scoreData.status === 'Verde' && 'Suas receitas superam as despesas. Continue assim!'}
                {scoreData.status === 'Amarelo' && 'Atenção: Suas despesas estão altas, mas você possui saldo em caixa.'}
                {scoreData.status === 'Vermelho' && 'Cuidado: Suas obrigações projetadas ultrapassam a capacidade do seu caixa atual e receitas a receber.'}
              </p>
            </>
          ) : (
            <p>Carregando termômetro...</p>
          )}
        </div>

        {/* Simulator Form */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Calculator size={24} color="var(--primary-color)" />
            <h2 style={{ fontSize: '1.2rem', color: '#333' }}>Simulador de Compras</h2>
          </div>
          <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
            Quer parcelar uma compra nova para a loja? Descubra se o seu caixa futuro aguenta pagar as parcelas.
          </p>
          <form onSubmit={handleSimulate} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#4b5563' }}>Valor Total da Compra (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                value={purchaseAmount}
                onChange={(e) => setPurchaseAmount(e.target.value)}
                placeholder="Ex: 5000.00"
                style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '1rem' }}
              />
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, color: '#4b5563' }}>Número de Parcelas (Meses)</label>
              <input
                type="number"
                required
                min="1"
                max="48"
                value={installments}
                onChange={(e) => setInstallments(e.target.value)}
                placeholder="Ex: 10"
                style={{ width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '1rem' }}
              />
            </div>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Simulando...' : 'Verificar se posso comprar'}
            </button>
          </form>

          {/* Result */}
          {simulationResult && (
            <div style={{ 
              marginTop: '2rem', 
              padding: '1.5rem', 
              borderRadius: '8px', 
              backgroundColor: simulationResult.isSafe ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${simulationResult.isSafe ? 'var(--success)' : 'var(--error)'}` 
            }}>
              <h3 style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                color: simulationResult.isSafe ? 'var(--success)' : 'var(--error)',
                marginBottom: '1rem'
              }}>
                {simulationResult.isSafe ? <CheckCircle /> : <XCircle />}
                {simulationResult.isSafe ? 'Compra Aprovada pelo Caixa!' : 'Risco de Faltar Dinheiro!'}
              </h3>
              
              <p style={{ marginBottom: '0.5rem', color: '#333' }}>
                Parcelas de: <strong>{formatCurrency(simulationResult.installmentValue)}</strong> / mês
              </p>
              
              <p style={{ color: '#666', fontSize: '0.95rem' }}>
                {simulationResult.isSafe 
                  ? 'Mesmo pagando essa compra, seu saldo projetado nunca ficará negativo nos próximos meses.' 
                  : 'Se você fizer essa compra, as parcelas consumirão mais do que você tem garantido em caixa e nas contas a receber projetadas.'}
              </p>
              
              <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fff', borderRadius: '4px' }}>
                <span style={{ fontSize: '0.85rem', color: '#666', display: 'block', marginBottom: '0.2rem' }}>Pior mês da projeção:</span>
                <strong style={{ color: simulationResult.lowestProjectedBalance < 0 ? 'var(--error)' : 'var(--success)' }}>
                  Saldo chegará a {formatCurrency(simulationResult.lowestProjectedBalance)}
                </strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
