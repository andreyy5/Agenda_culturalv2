import express from 'express';
import cors from 'cors';

import usuarioRoutes from './routes/usuarioRoutes.js';
import cidadeRoutes from './routes/cidadeRoutes.js';
import eventoRoutes from './routes/eventoRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

// Rotas principais
app.use('/usuarios', usuarioRoutes);
app.use('/cidades', cidadeRoutes);
app.use('/eventos', eventoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
