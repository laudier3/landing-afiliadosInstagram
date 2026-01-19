# 🚀 Landing Page - Captura de E-mails com Envio Automático

Este projeto é uma **Landing Page de captura de e-mails**, desenvolvida com **Next.js** no frontend e **Node.js + Express** no backend.  
Ao cadastrar um e-mail, ele é salvo no banco **PostgreSQL** e o usuário recebe um e-mail automático de boas-vindas com assunto personalizado.

---

## 🧩 Estrutura do Projeto

O projeto está dividido em duas camadas principais: **Frontend** e **Backend**.

frontend/app
├── components
│ ├── VideoPlayer.tsx
│ └── Videos.tsx
├── contact
│ └── page.tsx
├── favicon1.ico
├── favicon.ico
├── globals.css
├── layout.tsx
├── page copy.tsx
├── page.tsx
├── privacy
│ └── page.tsx
└── terms
└── page.tsx

backend/src
├── controllers
│ └── emailController.ts
├── data-source.ts
├── entity
│ └── Email.ts
├── routes.ts
├── server.ts
└── services
└── mailService.ts


---

## 🧠 Descrição das Pastas

### 📌 Frontend (`frontend/app`)
Responsável pela interface do usuário (Landing Page) e pela interação com a API.

- **`components/`**: Componentes reutilizáveis (ex.: vídeo player).
- **`page.tsx`**: Página principal da landing page.
- **`privacy/page.tsx`**: Página de Política de Privacidade.
- **`terms/page.tsx`**: Página de Termos de Uso.
- **`contact/page.tsx`**: Página de contato.
- **`layout.tsx`**: Layout global da aplicação.
- **`globals.css`**: Estilos globais.

---

### 📌 Backend (`backend/src`)
API REST para cadastrar, listar, atualizar e remover e-mails, além de enviar e-mail automático.

- **`controllers/`**
  - `emailController.ts` → Lógica de rotas e validações.
- **`entity/`**
  - `Email.ts` → Entidade TypeORM representando a tabela `emails`.
- **`services/`**
  - `mailService.ts` → Envio de e-mail com Nodemailer.
- **`data-source.ts`**
  - Configuração do TypeORM e conexão com PostgreSQL.
- **`routes.ts`**
  - Definição das rotas da API.
- **`server.ts`**
  - Inicialização do servidor Express.

---

## 🧰 Tecnologias Utilizadas

### Frontend
- **Next.js**
- **React**
- **Tailwind CSS**
- **TypeScript**

### Backend
- **Node.js**
- **Express**
- **TypeScript**
- **TypeORM**
- **PostgreSQL**
- **Nodemailer**
- **dotenv**

---

## ⚙️ Como Rodar o Projeto

### 1. Backend

```bash
cd backend
npm install
