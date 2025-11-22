const express = require('express');
const cors = require('cors');
const app = express();
const logsRoute = require('./routes/logs');

app.use(cors());
app.use(express.json());

app.use('/api/logs', logsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Mini SIEM backend running on port', PORT));
