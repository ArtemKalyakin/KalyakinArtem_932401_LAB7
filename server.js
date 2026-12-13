const express = require('express');
const path = require('path');
const {
  validateMovie,
  createMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
} = require('./movies');

const app = express();
app.use(express.json());


app.use(express.static(__dirname));

app.get('/api/movies', async (req, res) => {
  try {
    const { genre, minRating } = req.query;

    if (minRating !== undefined) {
      const r = Number(minRating);
      if (Number.isNaN(r) || r < 0 || r > 10)
        return res.status(400).json({ error: 'minRating должен быть в [0,10]' });
    }

    const movies = await getMovies({
      genre,
      minRating: minRating !== undefined ? Number(minRating) : undefined,
      limit: 10,
    });
    res.json(movies);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.get('/api/movies/:id', async (req, res) => {
  try {
    const movie = await getMovieById(req.params.id);
    if (!movie) return res.status(404).json({ error: 'Не найден' });
    res.json(movie);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.post('/api/movies', async (req, res) => {
  const errors = validateMovie(req.body);
  if (errors.length) return res.status(400).json({ errors });
  try {
    const created = await createMovie(req.body);
    res.status(201).json(created);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.put('/api/movies/:id', async (req, res) => {
  const errors = validateMovie(req.body, { partial: true });
  if (errors.length) return res.status(400).json({ errors });
  try {
    const updated = await updateMovie(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Не найден' });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.delete('/api/movies/:id', async (req, res) => {
  try {
    const ok = await deleteMovie(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Не найден' });
    res.json({ message: 'Удалено' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Сервер запущен: http://localhost:${PORT}`));