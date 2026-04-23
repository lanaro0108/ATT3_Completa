// Imports
const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middlewares de parseo
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EXERCÍCIO 3: Middleware de Registro de Requisições
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

// EXERCÍCIO 5: Servir Arquivos Estáticos
app.use(express.static(path.join(__dirname, 'public')));

// EXERCÍCIO 1: Rota GET /hello
app.get('/hello', (req, res) => {
    res.send('Olá, Mundo!');
});

// EXERCÍCIO 2: Gerenciamento de Tarefas
let tarefas = [];
let tarefaId = 0;

// GET /tarefas - Retorna todas as tarefas
app.get('/tarefas', (req, res) => {
    res.json(tarefas);
});

// POST /tarefas - Adiciona nova tarefa
app.post('/tarefas', (req, res) => {
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome da tarefa é obrigatório' });
    }
    
    const novaTarefa = { id: tarefaId++, nome };
    tarefas.push(novaTarefa);
    
    res.status(201).json(novaTarefa);
});

// DELETE /tarefas/:id - Remove uma tarefa
app.delete('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const index = tarefas.findIndex(t => t.id === parseInt(id));
    
    if (index === -1) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }
    
    const tarefaRemovida = tarefas.splice(index, 1);
    res.json({ mensagem: 'Tarefa removida com sucesso', tarefa: tarefaRemovida[0] });
});

// EXERCÍCIO 7: API RESTful de Usuários

// GET /usuarios - Retorna todos os usuários
app.get('/usuarios', (req, res) => {
    res.json(db.buscarTodos());
});

// POST /usuarios - Adiciona novo usuário
app.post('/usuarios', (req, res) => {
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome do usuário é obrigatório' });
    }
    
    const novoUsuario = db.adicionar(nome);
    res.status(201).json(novoUsuario);
});

// GET /usuarios/:id - Retorna um usuário específico
app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const usuario = db.buscarPorId(id);
    
    if (!usuario) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }
    
    res.json(usuario);
});

// PUT /usuarios/:id - Atualiza um usuário
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { nome } = req.body;
    
    if (!nome) {
        return res.status(400).json({ erro: 'Nome do usuário é obrigatório' });
    }
    
    const usuarioAtualizado = db.atualizar(id, nome);
    
    if (!usuarioAtualizado) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }
    
    res.json(usuarioAtualizado);
});

// DELETE /usuarios/:id - Remove um usuário
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const usuarioRemovido = db.deletar(id);
    
    if (!usuarioRemovido) {
        return res.status(404).json({ erro: 'Usuário não encontrado' });
    }
    
    res.json({ mensagem: 'Usuário removido com sucesso', usuario: usuarioRemovido[0] });
});

// EXERCÍCIO 4: Middleware de Tratamento de Erros
app.use((err, req, res, next) => {
    console.error('Erro:', err);
    res.status(500).json({ 
        erro: 'Erro interno do servidor',
        mensagem: err.message 
    });
});

app.use((req, res) => {
    res.status(404).json({ erro: 'Rota não encontrada' });
});

app.listen(PORT, () => {
    console.log(`✓ Servidor rodando em http://localhost:${PORT}`);
});
