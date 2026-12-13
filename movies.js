const db = require('./db');

function validateMovie(data, { partial = false } = {}) {
  const errors = [];
  if (!partial || data.title !== undefined) {
    if (typeof data.title !== 'string' || !data.title.trim())
      errors.push('title — непустая строка');
  }
  if (!partial || data.genre !== undefined) {
    if (typeof data.genre !== 'string' || !data.genre.trim())
      errors.push('genre — непустая строка');
  }
  if (!partial || data.rating !== undefined) {
    const r = Number(data.rating);
    if (Number.isNaN(r) || r < 0 || r > 10)
      errors.push('rating должен быть в [0, 10]');
  }
  if (!partial || data.release_year !== undefined) {
    if (!Number.isInteger(Number(data.release_year)))
      errors.push('release_year — целое число');
  }
  return errors;
}

function createMovie({ title, genre, rating, release_year }) {
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO movies (title, genre, rating, release_year) VALUES (?, ?, ?, ?)`;
    db.run(sql, [title, genre, Number(rating), Number(release_year)], function (err) {
      if (err) return reject(err);
      resolve({
        id: this.lastID,
        title,
        genre,
        rating: Number(rating),
        release_year: Number(release_year),
      });
    });
  });
}

function getMovies({ genre, minRating, limit } = {}) {
  return new Promise((resolve, reject) => {
    const where = [];
    const params = [];

    if (genre)     { where.push('LOWER(genre) LIKE LOWER(?)');   params.push(`%${genre}%`); }
    if (minRating) { where.push('rating >= ?'); params.push(Number(minRating)); }

    let sql = 'SELECT * FROM movies';
    if (where.length) sql += ' WHERE ' + where.join(' AND ');
    sql += ' ORDER BY rating DESC';
    if (limit) { sql += ' LIMIT ?'; params.push(Number(limit)); }

    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
  });
}

function getMovieById(id) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM movies WHERE id = ?', [id], (err, row) =>
      err ? reject(err) : resolve(row));
  });
}

function updateMovie(id, data) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM movies WHERE id = ?', [id], (err, row) => {
      if (err) return reject(err);
      if (!row) return resolve(null);

      const u = {
        title:        data.title        ?? row.title,
        genre:        data.genre        ?? row.genre,
        rating:       data.rating       !== undefined ? Number(data.rating) : row.rating,
        release_year: data.release_year !== undefined ? Number(data.release_year) : row.release_year,
      };

      db.run(
        `UPDATE movies SET title=?, genre=?, rating=?, release_year=? WHERE id=?`,
        [u.title, u.genre, u.rating, u.release_year, id],
        function (e) {
          if (e) return reject(e);
          resolve({ id: Number(id), ...u });
        }
      );
    });
  });
}

function deleteMovie(id) {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM movies WHERE id = ?', [id], function (err) {
      if (err) return reject(err);
      resolve(this.changes > 0);
    });
  });
}

module.exports = {
  validateMovie,
  createMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};