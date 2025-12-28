import { useState } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';

export default function SqlEditor() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState([]);
  const [hint, setHint] = useState('');

  const runQuery = async () => {
    const res = await axios.post('http://localhost:5000/run', { query });
    setResult(res.data);
  };

  const getHint = async () => {
    const res = await axios.post('http://localhost:5000/hint', {
      question: 'Write SQL query for given problem'
    });
    setHint(res.data.hint);
  };

  return (
    <div>
      <Editor height="200px" language="sql" onChange={setQuery} />

      <button onClick={runQuery}>Execute</button>
      <button onClick={getHint}>Get Hint</button>

      <pre>{hint}</pre>

      <table>
        <tbody>
          {result.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
