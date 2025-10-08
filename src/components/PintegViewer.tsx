import React, { useEffect, useRef } from 'react';
import pinteg from 'pinteg';

type Props = {
  schema: any | null;
  readonly: boolean;
  inputObject?: any | null;
};

const PintegViewer: React.FC<Props> = ({ schema, readonly = false, inputObject = null }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const containerId = 'pinteg';

  const clearContainer = () => {
    const root = containerRef.current;
    if (!root)
        return;
    root.innerHTML = '';
  };

  useEffect(() => {
    console.log("PintegViewer.useEffect() schema=", schema, " readonly=", readonly, " inputObject=", inputObject);
    clearContainer();
    
    try {
      const objSchema = JSON.parse(schema);
      pinteg
        .setDivId(containerId)
        .setMainSchema(objSchema)
        .buildForm();
    } catch (e) {
      console.error('pinteg build failed', e);
    }
  }, [schema, readonly, inputObject]);

  return <div id={containerId} ref={containerRef} />;
};

export default PintegViewer;
