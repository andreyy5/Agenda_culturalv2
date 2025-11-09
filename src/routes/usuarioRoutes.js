import express from 'express';
import { criarUsuario, login, listarUsuarios } from '../controllers/usuarioController.js';

const router = express.Router();

router.post('/', criarUsuario);
router.post('/login', login);
router.get('/', listarUsuarios);

export default router;
