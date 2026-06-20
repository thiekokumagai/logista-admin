# Phase 3: Inteligência CFO (Simulador e Score)

## Objective
Criar a interface principal do Simulador de Compras e do Termômetro da Empresa (Score de Saúde Financeira), consumindo os endpoints construídos na Fase 3 do Backend.

## Context
O lojista precisa de uma interface dedicada para consultar a saúde financeira atual (baseada nas transações) e para simular se uma nova compra parcelada irá colocar a empresa em risco no futuro (baseado na projeção futura). A arquitetura visual deve manter o padrão CFO Fácil (simples, limpa e responsiva).

## Steps

1. **Estrutura da Rota e Navegação**
   - [x] Criar componente `Simulator.tsx` em `src/pages/`.
   - [x] Adicionar a rota `/simulator` protegida em `App.tsx`.
   - [x] Atualizar o `Dashboard.tsx` para incluir o botão "Inteligência CFO", permitindo navegação para o simulador.

2. **Termômetro da Empresa (Score)**
   - [x] Fazer requisição `GET /financial-health/score`.
   - [x] Renderizar um card contendo a nota de `0 a 100`.
   - [x] Adicionar indicadores visuais (Ícones e Cores: Verde, Amarelo, Vermelho) para ilustrar o risco.

3. **Simulador de Compras**
   - [x] Criar formulário solicitando "Valor Total" e "Quantidade de Parcelas".
   - [x] Fazer requisição `POST /financial-health/simulate-purchase`.
   - [x] Renderizar o resultado da projeção:
     - Card de SUCESSO (Verde) quando `isSafe: true`.
     - Card de RISCO (Vermelho) quando `isSafe: false`, mostrando o saldo negativo.

4. **Refinamento do Axios (`api.ts`)**
   - [x] Padronizar a URL Base utilizando a variável ambiente `VITE_ADMIN_API` para sincronizar as chamadas ao backend com as novas rotas parametrizadas.

## Completion State
- O Admin está compilando sem erros no Vite.
- O Simulador exibe dinamicamente o status financeiro consultando a API.
- O fluxo completo de navegação (Login -> Dashboard -> Inteligência CFO) funciona corretamente.
