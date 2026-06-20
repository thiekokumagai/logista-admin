# Phase 2: Dashboard Inteligente e Transações (Admin Web)

**Goal:** Interface principal com cards de resumo financeiro e listagem do fluxo.
**Mode:** mvp

## Success Criteria
1. Cards visuais mostrando saldo atual, contas a pagar e a receber.
2. Tela de entrada de dados (nova transação) conectada à API.

## Tasks

### 1. Criar Cards do Dashboard
- **Ação:** Atualizar `Dashboard.tsx` para buscar os dados de `/transactions/summary`.
- **Ação:** Implementar 4 cards visuais e coloridos: Saldo Atual (Azul/Verde), Caixa Livre (Verde), Caixa Comprometido (Vermelho), Saldo Projetado (Azul escuro).
- **Validação:** Valores devem aparecer formatados em R$.

### 2. Componente de Listagem (Transactions)
- **Ação:** Criar `Transactions.tsx` que fará a busca em `GET /transactions`.
- **Ação:** Exibir tabela ou lista estilizada com a Data, Descrição, Valor, Tipo e Status.

### 3. Formulário de Nova Transação
- **Ação:** Incluir um formulário para adicionar Entradas (INCOME) ou Saídas (EXPENSE) chamando `POST /transactions`.
- **Ação:** Integrar o formulário diretamente no Dashboard ou em um Modal para UX fluida.
