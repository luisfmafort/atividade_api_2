const express = require('express');
const router = express.Router();
const db = require('./database/db');

router.get('/jogos', (req, res) => {
    db.all("SELECT * FROM games", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(rows);
    });
});

router.post('/jogos', (req, res) => {
    const { title, platform, genre, hours_played } = req.body;

    if (!title) {
        return res.status(400).json({ error: "O título do jogo é obrigatório!" });
    }

    const sql = 'INSERT INTO games (title, platform, genre, hours_played) VALUES (?, ?, ?, ?)';
    const params = [title, platform, genre, hours_played];
    
    db.run(sql, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, title, platform, genre, hours_played });
    });
});

router.put('/jogos/:id', (req, res) => {
    const { id } = req.params;
    const { title, platform, genre, hours_played } = req.body;
    
    const sql = 'UPDATE games SET title = ?, platform = ?, genre = ?, hours_played = ? WHERE id = ?';
    db.run(sql, [title, platform, genre, hours_played, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ message: "Jogo não encontrado" });
        res.status(200).json({ message: "Jogo atualizado com sucesso" });
    });
});

router.delete('/jogos/:id', (req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM games WHERE id = ?', id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ message: "Jogo não encontrado" });
        res.status(204).send(); 
    });
});

module.exports = router;