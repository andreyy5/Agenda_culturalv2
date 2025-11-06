import { PrismaClient } from '../../generated/prisma/index.js';
const prisma = new PrismaClient();

// Criar cidade
export const criarCidade = async (req, res) => {
  try {
    const { nome, estado } = req.body;
    const cidade = await prisma.cidade.create({ data: { nome, estado } });
    res.status(201).json(cidade);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

// Listar cidades
export const listarCidades = async (req, res) => {
  try {
    const cidades = await prisma.cidade.findMany();
    res.json(cidades);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
