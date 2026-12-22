const express = require("express");

const app = express();
const PORT = 3000;

// Permite receber dados JSON
app.use(express.json());

// Armazenamento temporário das tarefas
const tarefas = [];

// Contador para gerar IDs únicos
let proximoId = 1;

// ========================================
// GET - Rota principal
// ========================================

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "TaskFlow API funcionando!"
    });
});

// ========================================
// GET - Listar todas as tarefas
// ========================================

app.get("/tarefas", (req, res) => {
    return res.status(200).json(tarefas);
});

// ========================================
// POST - Cadastrar uma nova tarefa
// ========================================

app.post("/tarefas", (req, res) => {

    // Receber o título enviado pelo cliente
    const { titulo } = req.body || {};

    // Validar o título
    if (typeof titulo !== "string" || !titulo.trim()) {
        return res.status(400).json({
            erro: "O título da tarefa é obrigatório."
        });
    }

    // Criar a nova tarefa
    const novaTarefa = {
        id: proximoId++,
        titulo: titulo.trim(),
        concluida: false
    };

    // Adicionar a tarefa ao array
    tarefas.push(novaTarefa);

    // Retornar a tarefa criada
    return res.status(201).json(novaTarefa);
});


// ========================================
// PUT - Atualizar uma tarefa
// ========================================

app.put("/tarefas/:id", (req, res) => {

    // 1. Receber o ID da URL
    const id = Number(req.params.id);

    // 2. Validar o ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    // 3. Procurar a tarefa
    const tarefa = tarefas.find(
        tarefa => tarefa.id === id
    );

    // 4. Verificar se existe
    if (!tarefa) {
        return res.status(404).json({
            erro: "Tarefa não encontrada."
        });
    }

    // 5. Receber os novos dados
    const { titulo, concluida } = req.body || {};

    // 6. Validar o título
    if (typeof titulo !== "string" || !titulo.trim()) {
        return res.status(400).json({
            erro: "O título é obrigatório."
        });
    }

    // 7. Validar o status
    if (typeof concluida !== "boolean") {
        return res.status(400).json({
            erro: "O campo concluida deve ser true ou false."
        });
    }

    // 8. Atualizar a tarefa
    tarefa.titulo = titulo.trim();
    tarefa.concluida = concluida;

    // 9. Retornar a tarefa atualizada
    return res.status(200).json(tarefa);

});


// ========================================
// DELETE - Excluir uma tarefa pelo ID
// ========================================

app.delete("/tarefas/:id", (req, res) => {

    // Converter o ID recebido para número
    const id = Number(req.params.id);

    // Validar o ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    // Encontrar a posição da tarefa
    const posicao = tarefas.findIndex(
        tarefa => tarefa.id === id
    );

    // Verificar se a tarefa existe
    if (posicao === -1) {
        return res.status(404).json({
            erro: "Tarefa não encontrada."
        });
    }

    // Excluir a tarefa do array
    tarefas.splice(posicao, 1);

    // Retornar resposta de sucesso
    return res.status(200).json({
        mensagem: "Tarefa excluída com sucesso!"
    });
});

// ========================================
// Iniciar o servidor
// ========================================

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});