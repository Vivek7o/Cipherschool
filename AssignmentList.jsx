import { useState } from 'react';
import Editor from './Editor';

export default function AssignmentList() {
  const [showEditor, setShowEditor] = useState(false);

  return (
    <div>
      <h2>SQL Assignments</h2>

      <button onClick={() => setShowEditor(true)}>
        Attempt Assignment
      </button>

      {showEditor && <Editor />}
    </div>
  );
}
