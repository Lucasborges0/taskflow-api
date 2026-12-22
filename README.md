# TaskFlow API

API REST para gerenciamento de tarefas, desenvolvida com Node.js e Express.

## Tecnologias

- JavaScript
- Node.js
- Express.js

## Funcionalidades

- Cadastrar tarefas
- Listar tarefas
- Atualizar tarefas
- Excluir tarefas
- Validar dados recebidos

## Como executar

1. Instale as dependências:

npm install

2. Inicie o servidor:

node server.js

3. Acesse:

http://localhost:3000

## Endpoints

GET /tarefas
POST /tarefas
PUT /tarefas/:id
DELETE /tarefas/:id

## Observação

Atualmente, as tarefas são armazenadas em memória.
Os dados são perdidos quando o servidor é reiniciado.

## Autor

Lucas