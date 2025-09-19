const clientes = require("../data/clientes.data");

const listar = (req, res) => {
    res.status(200).send(clientes).end();
};

const buscar = (req, res) => {
    const idClientes  = req.params.id;

    var user = "não encontrado";

    clientes.forEach((clientes, index) => {
        if(clientes.id === idClientes) {
            user = clientes;
        }

    });

    res.send(user).end();
};


module.exports = {
    listar,
    buscar

};
