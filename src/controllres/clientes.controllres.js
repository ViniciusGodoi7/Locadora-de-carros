const prisma = require("../data/prisma.js");

const novoCliente = async (req, res) => {
    try {
        let { nome, CPF, email, CNH } = req.body;

        if (!nome || !CPF || !email || !CNH) {
            return res.status(400).send("Todos os campos são obrigatórios.");
        }

        const nomeLimpo = nome.trim();
        const palavrasDoNome = nomeLimpo.split(" ");
        if (nomeLimpo === "" || palavrasDoNome.length < 2) {
            return res.status(400).send("Digite o nome completo.");
        }

        let cpfLimpo = String(CPF).replace(/[^0-9]/g, "");
        if (cpfLimpo.length !== 11) {
            return res.status(400).send("CPF deve ter 11 números.");
        }

        email = email.trim().toLowerCase();
        if (!email.includes("@") || !email.includes(".")) {
            return res.status(400).send("Email inválido.");
        }

        const cnhLimpa = CNH.trim();
        if (isNaN(parseInt(cnhLimpa[0]))) {
            return res.status(400).send("CNH deve começar com número.");
        }

        
        const emailExiste = await prisma.clientes.findFirst({
            where: { email }
        });

        if (emailExiste) {
            return res.status(400).send("Email já cadastrado.");
        }

        const novo = await prisma.clientes.create({
            data: {
                nome: nomeLimpo,
                CPF: cpfLimpo,   // ✔ armazenar como string
                email,
                CNH: cnhLimpa
            }
        });

        res.status(201).json(novo);
    } catch (error) {
        console.log(error);
        res.status(500).send("Erro ao cadastrar cliente.");
    }
};

const listarCliente = async (req, res) => {
    const clientes = await prisma.clientes.findMany();
    res.json(clientes);
};

const buscarCliente = async (req, res) => {
    const { id } = req.params;

    const cliente = await prisma.clientes.findUnique({
        where: { id: Number(id) }
    });

    if (!cliente) return res.status(404).send("Cliente não encontrado.");
    res.json(cliente);
};


const apagarCliente = async (req, res) => {
    const { id } = req.params;

    try {
        const excluido = await prisma.clientes.delete({
            where: { id: Number(id) }
        });
        res.json(excluido);
    } catch {
        res.status(404).send("Cliente não encontrado.");
    }
};

const atualizarCliente = async (req, res) => {
    const { id } = req.params;
    const dados = req.body;

    if (dados.CPF) {
        dados.CPF = String(dados.CPF).replace(/[^0-9]/g, "");
    }

    try {
        const atualizado = await prisma.clientes.update({
            where: { id: Number(id) },
            data: dados
        });

        res.json(atualizado);
    } catch {
        res.status(404).send("Cliente não encontrado.");
    }
};

module.exports = {
    novoCliente,
    listarCliente,
    buscarCliente,
    apagarCliente,
    atualizarCliente
};