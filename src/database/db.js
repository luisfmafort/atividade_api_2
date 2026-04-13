const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS games (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            platform TEXT,
            genre TEXT,
            hours_played INTEGER
        )
    `);

    db.get("SELECT COUNT(*) as count FROM games", (err, row) => {
        if (row.count === 0) {
            const insert = db.prepare("INSERT INTO games (title, platform, genre, hours_played) VALUES (?, ?, ?, ?)");
            
            insert.run("Your Turn to Die", "PC", "Visual Novel", 99999);
            insert.run("Honkai: Star Rail", "PC/Mobile", "RPG", 1000);
            insert.run("Football Manager 2023", "PC", "Simulação", 500);
            insert.run("STEINS;GATE", "PC", "Visual Novel", 300);
            insert.run("Celeste", "PC", "Plataformer", 150);
            insert.run("Hollow Knight", "Switch", "Metroidvania", 100);
            insert.run("OMORI", "PC", "RPG", 60);
            insert.run("Doki Doki Literature Club", "PC", "Visual Novel", 50);
            insert.run("Pokémon Violet", "Switch", "RPG", 120);
            insert.run("Valorant", "PC", "FPS", 2000);

            insert.finalize();
            console.log("10 jogos iniciais inseridos com sucesso!");
        }
    });
});

module.exports = db;