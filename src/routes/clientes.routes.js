const express = require("express");
const router = express.Router();

const ClientesControllers = require("../controllers/clientes.controller");

router.get("/clientes", ClientesControllers.listar);
router.get("/clientes/:id", ClientesControllers.buscar);

module.exports = router;