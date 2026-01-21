const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.static('public'));

// API endpoint to proxy the webhook data
app.get('/api/data', async (req, res) => {
  try {
    const response = await fetch('https://n8n.srv1097137.hstgr.cloud/webhook/7abbb256-72fe-48e7-8e70-034d0b9ac9af');
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});