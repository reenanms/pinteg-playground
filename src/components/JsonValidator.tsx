import { useRef, useState, useEffect } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import Ajv from 'ajv';

type Props = {
  initialJson?: string;
  schema?: object | null;
  height?: string;
  onChange?: (jsonText: string) => void;
  autoValidate?: boolean;
  // when externalKey changes, reset the editor contents to initialJson
  externalKey?: string | number;
};

const ajv = new Ajv({ allErrors: true, strict: false });

export default function JsonValidator({ initialJson = '{}', schema = null, height = '220px', onChange, autoValidate = true }: Props) {
  const editorRef = useRef<any | null>(null);
  const [text, setText] = useState<string>(initialJson);
  const [errors, setErrors] = useState<any[]>([]);

  // if initialJson changes from parent (like loading a sample), update the editor
  const initialJsonRef = useRef(initialJson);
  useEffect(() => {
    if (initialJson !== initialJsonRef.current) {
      setText(initialJson);
      initialJsonRef.current = initialJson;
      if (onChange) onChange(initialJson);
      if (autoValidate) runValidate(initialJson);
      if (editorRef.current) {
        try {
          const model = editorRef.current.getModel();
          if (model) model.setValue(initialJson);
        } catch (e) {
          // ignore
        }
      }
    }
  }, [initialJson]);

  const handleMount: OnMount = (editor, monaco) => {
    try {
      editorRef.current = editor;

      const monacoAny = monaco as any;
      if (!schema)
        return;

      if(!monacoAny.languages)
        return;

      if(!monacoAny.languages.json)
        return;

      monacoAny.languages.json.jsonDefaults.setDiagnosticsOptions({
        validate: true,
        schemas: [{ uri: 'http://local/schema.json', fileMatch: ['*'], schema }]
      });
    } catch (e) {
      console.error(e);
    }
  };

  const runValidate = (value?: string) => {
    try {
      const text = value || '';
      const parsed = JSON.parse(text);
      if (!schema) {
        setErrors([]);
        return;
      }
      
      const validate = ajv.compile(schema as object);
      const valid = validate(parsed);
      if (valid) {
        setErrors([]);
        return;
      }
      
      setErrors(validate.errors || []);
    } catch (err: any) {
      setErrors([{ message: err.message || 'Invalid JSON', keyword: 'parse' }]);
    }
  };

  const handleChange = (value?: string) => {
    const v = value || '';
    setText(v);
    if (onChange) onChange(v);
    if (autoValidate) runValidate(v);
  };

  // const jumpToError = (err: any) => {
  //   if (!editorRef.current) return;
  //   const editor = editorRef.current;
  //   // try to map AJV instancePath (JSON Pointer) to a rough search in the text
  //   if (err.instancePath) {
  //     const pointer = err.instancePath.replace(/\//g, '');
  //     if (pointer) {
  //       const model = editor.getModel();
  //       const matches = model.findMatches('"' + pointer + '"', false, false, false, null, true);
  //       if (matches && matches.length) {
  //         const range = matches[0].range;
  //         editor.revealRangeInCenter(range);
  //         editor.setPosition({ lineNumber: range.startLineNumber, column: range.startColumn + 1 });
  //         editor.focus();
  //         return;
  //       }
  //     }
  //   }
  //   // fallback: reveal top
  //   editor.revealLine(1);
  //   editor.setPosition({ lineNumber: 1, column: 1 });
  //   editor.focus();
  // };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

      <div style={{ flex: '1 1 auto', minHeight: 0 }}>
        <Editor
          defaultLanguage="json"
          defaultValue={initialJson}
          value={text}
          onMount={handleMount}
          onChange={handleChange}
          options={{ minimap: { enabled: false }, tabSize: 2 }}
          height={height}
        />
      </div>

      <div style={{ marginTop: 8 }}>
        {errors.map(buildErrorInfos)}
      </div>

    </div>
  );

  function buildErrorInfos(err, i) {
    const mainDivStyle = { padding: 8, borderBottom: '1px solid #eee' };
    const infosDivStyle = { fontSize: 12, color: '#666' };
    
    const errorMessage = <div style={{ fontWeight: 600 }}>{err.message || err.keyword}</div>;
    const instancePathInfos = err.instancePath && <div style={infosDivStyle}>path: {err.instancePath}</div>;
    const pathInfos = err.params && <div style={infosDivStyle}>expected: {JSON.stringify(err.params)}</div>;

    
    return (
      <div key={i} style={mainDivStyle}>
        {errorMessage}
        {instancePathInfos}
        {pathInfos}
        {/* <div style={{ marginTop: 6 }}>
          <button onClick={() => jumpToError(err)}>Jump to</button>
        </div> */}
      </div>
    );
  }
}
