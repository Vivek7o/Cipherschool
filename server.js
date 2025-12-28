const express = require('express');
const cors = require('cors');

const runQuery = require('./execute');
const getHint = require('./hint');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/run', runQuery);
app.post('/hint', getHint);

app.listen(5000, () => {
  console.log('Server started on port 5000');
});
