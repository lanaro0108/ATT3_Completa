// db.js
let usuarios = [
    { id: 1, nome: "Laura" },
    { id: 2, nome: "Pedro" }
];

const buscarTodos = () => usuarios;

const buscarPorId = (id) => usuarios.find(u => u.id === parseInt(id));

const adicionar = (nome) => {
    const novoUsuario = { id: usuarios.length + 1, nome };
    usuarios.push(novoUsuario);
    return novoUsuario;
};

const atualizar = (id, nome) => {
    const index = usuarios.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
        usuarios[index].nome = nome;
        return usuarios[index];
    }
    return null;
};

const deletar = (id) => {
    const index = usuarios.findIndex(u => u.id === parseInt(id));
    if (index !== -1) {
        return usuarios.splice(index, 1);
    }
    return null;
};

module.exports = { buscarTodos, buscarPorId, adicionar, atualizar, deletar };