const produtos = require("../data/produtos.data");

const listar = (req, res) => {
    res.status(200).send(produtos).end();
};

const buscar = (req, res) => {
    const idProdutos = req.params.id;

    var user = "não encontrado";

    produtos.forEach((produto, index) => {
        if(produto.id == idProdutos) {
            user = produto;
        }
    });

    res.send(user).end();
};

const cadastrar = (req, res) => {
    const novoProdutos= req.body;
    produtos.push(novoProdutos);
    res.status(201).send("Cadastrado com sucesso !").end();
};

const apagar = (req, res) => {
    const idProdutos = req.params.id;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if(produto.id == idProdutos){
            indice = index;
        }
    });

    if(indice === -1){
        res.status(404).end();
    } else {
        produtos.splice(indice,1);
        res.status(204).end();
    };
};

const atualizar = (req, res) => {
    const idProdutos = req.params.id;
    const novosDados = req.body;

    var indice = -1;

    produtos.forEach((produto, index) => {
        if(produto.id == idProdutos) indice = index;
    });

    if(indice === -1) {
        res.status(404).end();
    } else {
        Object.keys(novosDados).forEach((key) => {
            produtos[indice][key] = novosDados[key];
        });
        res.status(204).end();
    }
};

module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    atualizar
};
