const express = require('express');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3333;

function randomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const products = [
  { id: 1, name: 'Notebook', price: 3500 },
  { id: 2, name: 'Mouse', price: 80 },
  { id: 3, name: 'Teclado', price: 150 },
];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'local-api-k6' });
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const p = products.find((x) => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'not found' });
  res.json(p);
});

app.post('/orders', (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'items required' });
  }
  const total = items.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);
  res.status(201).json({ id: Math.floor(Math.random() * 1000000), total });
});

app.get('/slow', (req, res) => {
  const delay = randomDelay(100, 500);
  setTimeout(() => res.json({ delay, ok: true }), delay);
});

app.get('/error', (req, res) => {
  const r = Math.random();
  if (r < 0.1) return res.status(500).json({ error: 'random failure' });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`API local ouvindo em http://localhost:${PORT}`);
});
