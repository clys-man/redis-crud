const express = require('express');
const redis = require('redis');
const path = require('path');

const app = express();
const client = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379
  }
});

client.on('error', (err) => console.error('Redis Client Error', err));
client.connect();

app.use(express.json());
app.use(express.static('public'));

app.post('/api/create', async (req, res) => {
  try {
    const { key, value } = req.body;
    await client.set(key, value);
    res.json({ success: true, message: 'Item criado' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/read/:key', async (req, res) => {
  try {
    const value = await client.get(req.params.key);
    if (value === null) {
      res.status(404).json({ success: false, message: 'Chave não encontrada' });
    } else {
      res.json({ success: true, key: req.params.key, value });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/list', async (req, res) => {
  try {
    const keys = await client.keys('*');
    const items = [];
    for (const key of keys) {
      const value = await client.get(key);
      items.push({ key, value });
    }
    res.json({ success: true, items });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put('/api/update', async (req, res) => {
  try {
    const { key, value } = req.body;
    const exists = await client.exists(key);
    if (!exists) {
      res.status(404).json({ success: false, message: 'Chave não encontrada' });
    } else {
      await client.set(key, value);
      res.json({ success: true, message: 'Item atualizado' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.delete('/api/delete/:key', async (req, res) => {
  try {
    const deleted = await client.del(req.params.key);
    if (deleted === 0) {
      res.status(404).json({ success: false, message: 'Chave não encontrada' });
    } else {
      res.json({ success: true, message: 'Item deletado' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
