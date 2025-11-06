import { PrismaClient } from '../../generated/prisma/index.js';
import jwt from 'jsonwebtoken';
const prisma = new PrismaClient();
const JWT_SECRET = 'seuSegredoSuperSeguro';

// Middleware para autenticação
export const autenticar = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ erro: 'Token não fornecido' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.usuarioId = decoded.id;
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido' });
  }
};

// Criar evento
export const criarEvento = async (req, res) => {
  try {
    const { titulo, descricao, data, horario, local, categoria, cidadeId } = req.body;

    const evento = await prisma.evento.create({
      data: {
        titulo,
        descricao,
        data: new Date(data),
        horario,
        local,
        categoria,
        cidadeId,
        usuarioId: req.usuarioId,
      },
    });

    res.status(201).json(evento);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

// Listar todos
export const listarEventos = async (req, res) => {
  try {
    const eventos = await prisma.evento.findMany({
      include: { cidade: true, usuario: true },
    });
    res.json(eventos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

// Buscar por ID
export const buscarEvento = async (req, res) => {
  try {
    const evento = await prisma.evento.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { cidade: true, usuario: true },
    });
    if (!evento) return res.status(404).json({ erro: 'Evento não encontrado' });
    res.json(evento);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

// Buscar por cidade
export const listarPorCidade = async (req, res) => {
  try {
    const eventos = await prisma.evento.findMany({
      where: { cidadeId: parseInt(req.params.cidadeId) },
      include: { cidade: true, usuario: true },
    });
    res.json(eventos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};

// Deletar
export const deletarEvento = async (req, res) => {
  try {
    await prisma.evento.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ mensagem: 'Evento removido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
};
