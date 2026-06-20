# Phase 1: Setup e Autenticação (Admin Web)

**Goal:** Inicializar projeto Vite e criar UI de Login/Registro.
**Mode:** mvp

## Success Criteria
1. Projeto rodando com rotas protegidas usando `react-router-dom`.
2. Tela de login e cadastro integradas à API do backend.
3. Estilização base configurada com cores Azul escuro, Verde e Branco.

## Tasks

### 1. Inicializar o Projeto Vite [DONE]
- **Ação:** Projeto React + TS criado e dependências instaladas.

### 2. Configurar Roteamento e Estilos Globais [BLOCKING]
- **Ação:** Configurar `react-router-dom` em `src/main.tsx` ou `App.tsx`. Limpar o CSS padrão e adicionar as variáveis CSS de cor em `index.css`.
- **Validação:** A estrutura principal de rotas deve estar limpa e funcional.

### 3. Tela de Login [BLOCKING]
- **Ação:** Criar o componente `Login.tsx` com campos de E-mail e Senha. 
- **Estilo:** Visual simples com foco no formulário centralizado, botões verdes em fundo claro/azul escuro.
- **Validação:** Formulário deve submeter requisição POST para a API `/auth/signin`.

### 4. Tela de Cadastro [BLOCKING]
- **Ação:** Criar componente `Register.tsx` com campos: Nome da empresa, CNPJ, Regime tributário, E-mail, e Senha.
- **Validação:** Formulário deve submeter os dados para `/auth/signup`.

### 5. Integração e Rota Protegida [BLOCKING]
- **Ação:** Configurar `axios` com interceptor que injete o token JWT.
- **Ação:** Criar componente `ProtectedRoute` que redireciona para login se o token não existir.
- **Ação:** Criar um `Dashboard` placeholder (`Dashboard.tsx`) e protegê-lo.
- **Validação:** Após login bem-sucedido, redirecionar o usuário para `/dashboard`.
