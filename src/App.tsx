import React, { useState, useEffect } from 'react';
import { Allotment } from 'allotment';
import 'allotment/dist/style.css';
import Ajv from 'ajv';
import PintegViewer from './components/PintegViewer';
import './App.css';

const ajv = new Ajv();

const App: React.FC = () => {
  const [json, setJson] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [schema, setSchema] = useState<any | null>(null);
  const [types, setTypes] = useState<Array<any>>([]);
  const [newTypeName, setNewTypeName] = useState<string>('');
  const [newTypeJson, setNewTypeJson] = useState<string>('');
  const [selectedTypeIndex, setSelectedTypeIndex] = useState<number | null>(null);
  const [schemaEditor, setSchemaEditor] = useState<string>('');
  const [readonly, setReadonly] = useState<boolean>(false);
  const [objectJson, setObjectJson] = useState<string>('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('pinteg_types');
      if (stored) setTypes(JSON.parse(stored));
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('pinteg_types', JSON.stringify(types));
    } catch (e) {}
  }, [types]);

  const addType = () => {
    if (!newTypeName) return alert('Please enter a name for the type');
    try {
      const parsed = JSON.parse(newTypeJson);
      const entry = { name: newTypeName, json: parsed };
      setTypes((t) => [...t, entry]);
      setNewTypeName('');
      setNewTypeJson('');
      setSelectedTypeIndex(types.length);
    } catch (err) {
      alert('Invalid JSON for type');
    }
  };

  const removeType = (index: number) => {
    setTypes((t) => t.filter((_, i) => i !== index));
    setSelectedTypeIndex((i) => (i === index ? null : i && i > index ? i - 1 : i) as any);
  };

  const useSelectedType = () => {
    if (selectedTypeIndex == null) return alert('Select a type first');
    const t = types[selectedTypeIndex];
    setSchemaEditor(JSON.stringify(t.json, null, 2));
  };

  const buildFromEditor = () => {
    try {
      const parsedSchema = JSON.parse(schemaEditor || json);
      let parsedObject: any = null;
      if (objectJson && objectJson.trim() !== '') parsedObject = JSON.parse(objectJson);

      setIsValid(true);
      setSchema(parsedSchema);
      setObjectJson(parsedObject ? JSON.stringify(parsedObject) : '');
    } catch (err: any) {
      setIsValid(false);
      alert('Invalid schema or object JSON: ' + err.message);
    }
  };

  const formatObjectJson = () => {
    if (!objectJson || objectJson.trim() === '') return alert('No object JSON to format');
    try {
      const parsed = JSON.parse(objectJson);
      setObjectJson(JSON.stringify(parsed, null, 2));
    } catch (err: any) {
      alert('Invalid JSON: ' + err.message);
    }
  };

  return (
    <div className="App">
      <Allotment>
        <Allotment.Pane>
          <div className="pane-content controls">
            <h2>Controls</h2>

            <section className="types">
              <h3>Types (named JSON schemas)</h3>
              {types.length === 0 && <p className="muted">No types yet — add one below.</p>}
              <ul className="types-list">
                {types.map((t, idx) => (
                  <li key={idx} className={selectedTypeIndex === idx ? 'selected' : ''}>
                    <label>
                      <input
                        type="radio"
                        name="selectedType"
                        checked={selectedTypeIndex === idx}
                        onChange={() => setSelectedTypeIndex(idx)}
                      />
                      <strong>{t.name}</strong>
                    </label>
                    <div className="type-actions">
                      <button onClick={() => { setSchemaEditor(JSON.stringify(t.json, null, 2)); }}>Use</button>
                      <button onClick={() => removeType(idx)}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="add-type">
                <h4>Add type</h4>
                <input
                  placeholder="Type name"
                  value={newTypeName}
                  onChange={(e) => setNewTypeName(e.target.value)}
                />
                <textarea
                  placeholder='Type JSON schema (e.g. {"type":"object",...})'
                  value={newTypeJson}
                  onChange={(e) => setNewTypeJson(e.target.value)}
                />
                <div>
                  <button onClick={addType}>Add Type</button>
                </div>
              </div>
            </section>

            <section className="schema-editor">
              <h3>Schema editor</h3>
              <textarea
                value={schemaEditor || json}
                onChange={(e) => setSchemaEditor(e.target.value)}
                rows={12}
                className={isValid === false ? 'invalid' : ''}
              />
              {isValid === false && <p className="error">Invalid JSON</p>}
              <div className="options">
                <label>
                  <input type="checkbox" checked={readonly} onChange={(e) => setReadonly(e.target.checked)} /> Readonly mode
                </label>
              </div>
            </section>

            <section className="object-input">
              <h3>Object (instance) input</h3>
              <textarea
                placeholder='Optional object JSON to populate the form (e.g. {"name":"Alice"})'
                value={objectJson}
                onChange={(e) => setObjectJson(e.target.value)}
                rows={6}
              />
              <div style={{display: 'flex', gap: 8, marginTop: 8}}>
                <button onClick={formatObjectJson}>Format JSON</button>
                <button onClick={() => setObjectJson('')} className="btn-ghost">Clear</button>
              </div>
            </section>

            <div className="controls-actions">
              <button onClick={useSelectedType}>Copy selected type into editor</button>
              <button onClick={buildFromEditor}>Build pinteg form</button>
              <button onClick={() => { const root = document.getElementById('pinteg'); if (root) root.innerHTML = ''; }}>Clear visualization</button>
            </div>
          </div>
        </Allotment.Pane>
        <Allotment.Pane>
          <div className="pane-content visualization">
            <h2>pinteg component</h2>
            <PintegViewer schema={schema} readonly={readonly} inputObject={objectJson ? JSON.parse(objectJson) : null} />
          </div>
        </Allotment.Pane>
      </Allotment>
    </div>
  );
};

export default App;
