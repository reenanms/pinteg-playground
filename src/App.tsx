import React, { useState, useEffect } from 'react';
import { Allotment } from 'allotment';
import 'allotment/dist/style.css';
import PintegViewer from './components/PintegViewer';
import './App.css';
import JsonValidator from './components/JsonValidator';

const App: React.FC = () => {
  const [schemaEditor, setSchemaEditor] = useState<string>('');
  //const [readonly, setReadonly] = useState<boolean>(false);


  return (
    <div className="App">
      <Allotment>
        <Allotment.Pane>
          <div className="pane-content controls">
            <h2>Controls</h2>
             
            <JsonValidator
                        initialJson={schemaEditor || '{\n  "type": "object",\n  "properties": {}\n}'}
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
