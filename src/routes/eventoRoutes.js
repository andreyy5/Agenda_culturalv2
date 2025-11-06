import express from 'express';
import {
  criarEvento,
  listarEventos,
  buscarEvento,
  listarPorCidade,
  deletarEvento,
  autenticar
} from '../controllers/eventoController.js';

const router = express.Router();

router.post('/', autenticar, criarEvento);
router.get('/', listarEventos);
router.get('/:id', buscarEvento);
router.get('/cidade/:cidadeId', listarPorCidade);
router.delete('/:id', autenticar, deletarEvento);

export default router;
