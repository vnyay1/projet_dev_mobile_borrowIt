require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api', require('./routes'));

const port = process.env.PORT || 4000;
app.listen(port, '0.0.0.0', () => console.log(`API sur http://localhost:${port}/api`));