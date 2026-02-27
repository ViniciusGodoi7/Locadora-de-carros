require('dotenv').config();

const express = require("express");
const cors = require("cors");

const app = express();
const carroRoutes = require("./src/routes/carros.routes");
const clienteRoutes = require("./src/routes/clientes.routes");

app.use(express.json());
app.use(cors());

app.use("/carros", carroRoutes);
app.use("/clientes", clienteRoutes);

app.listen(process.env.PORT_APP, () => {
console.log("Online na porta " + process.env.PORT_APP);
});