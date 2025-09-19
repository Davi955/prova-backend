const express = require("express");
const router = express.Router();

const PedidosControllers = require("../controllers/pedidos.controller");

router.get("/pedidos", PedidosControllers.listar);
router.get("/pedidos/:id", PedidosControllers.buscar);
router.patch("/pedidos/:id", PedidosControllers.atualizar);


module.exports = router;
