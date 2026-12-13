const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./movies.db', (err) => {
  if (err) console.error('Ошибка БД:', err.message);
  else console.log('SQLite подключена (movies.db)');
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS movies (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      title        TEXT    NOT NULL,
      genre        TEXT    NOT NULL,
      rating       REAL    NOT NULL CHECK (rating >= 0 AND rating <= 10),
      release_year INTEGER NOT NULL
    )
  `);
});

module.exports = db;