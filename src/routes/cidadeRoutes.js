import express from 'express';
import { criarCidade, listarCidades } from '../controllers/cidadeController.js';

const router = express.Router();

router.post('/', criarCidade);
router.get('/', listarCidades);

export default router;
