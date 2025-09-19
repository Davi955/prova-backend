const pedidos = require("../data/pedidos.data");

const listar = (req, res) => {
    res.status(200).json(pedidos);
};

const buscar = (req, res) => {
    const idPedidos = req.params.id;
    let pedidoEncontrado = pedidos.find(p => p.id == idPedidos);

    if(!pedidoEncontrado) {
        return res.status(404).send("Pedido não encontrado");
    }

    res.status(200).json(pedidoEncontrado);
};

const atualizar = (req, res) => {
    const id = req.params.id;
    const novosDados = req.body;

    const indice = pedidos.findIndex(p => p.id == id);

    if(indice === -1) return res.status(404).send("Pedido não encontrado");

    Object.keys(novosDados).forEach((chave) => {
        pedidos[indice][chave] = novosDados[chave];
    });

    res.status(200).send("Pedido atualizado com sucesso!");
};

module.exports = {
    listar,
    buscar,
    atualizar
};
