function checkSQL(query) {
  const badWords = ['DROP', 'DELETE', 'UPDATE', 'INSERT', 'ALTER'];

  for (let word of badWords) {
    if (query.toUpperCase().includes(word)) {
      return false;
    }
  }
  return true;
}

module.exports = checkSQL;
