const pool = require('./db');
const checkSQL = require('./sqlCheck');

async function runQuery(req, res) {
  const query = req.body.query;

  if (!checkSQL(query)) {
    return res.status(400).send('Unsafe query');
  }

  try {
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(400).send(err.message);
  }
}

module.exports = runQuery;
