import React, { useState } from 'react';
import { Allotment } from 'allotment';
import 'allotment/dist/style.css';
import PintegViewer from './components/PintegViewer';
import './App.css';
import JsonValidator from './components/JsonValidator';
import examples from './resources/examples';

const App: React.FC = () => {
  const [schemaEditor, setSchemaEditor] = useState<string>('');
  const [selectedExample, setSelectedExample] = useState<string>('');


  const setTemplateSchema = async () => {
    if (!selectedExample) return;
    try {
      const found = examples.find(x => x.name === selectedExample);
      if (!found) return;
      setSchemaEditor(found.content);
    } catch {
    }
  };

  return (
    <div className="App">
      <Allotment>
        <Allotment.Pane>
          <div className="pane-content controls">
            <h2>Controls</h2>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>Load example</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select value={selectedExample} onChange={(e) => setSelectedExample(e.target.value)} style={{ flex: '1 1 auto' }}>
                  <option value="">-- choose an example --</option>
                  {examples.map((ex) => (
                    <option key={ex.name} value={ex.name}>{ex.name}</option>
                  ))}
                </select>
                <button onClick={setTemplateSchema}>Load</button>
              </div>
            </div>

            <JsonValidator
                        initialJson={schemaEditor || '{}'}
                schema={null}
                height="220px"
                onChange={(v) => setSchemaEditor(v)}
                autoValidate={true}
              />
          </div>
        </Allotment.Pane>
        <Allotment.Pane>
          <div className="pane-content visualization">
            <h2>Screen built</h2>
            <PintegViewer schema={schemaEditor} readonly={false} inputObject={null} />
          </div>
        </Allotment.Pane>
      </Allotment>
    </div>
  );
};

export default App;
