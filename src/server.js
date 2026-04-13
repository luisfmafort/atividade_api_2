const express = require('express');
const cors = require('cors');
const db = require('./database/db');
const gameRoutes = require('./routes');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API de Jogos funcionando!');
});

app.use(gameRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});