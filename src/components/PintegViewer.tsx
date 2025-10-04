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

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    root.innerHTML = '';
    
    try {
      pinteg.setDivId(containerId).setMainSchema(schema).buildForm();
    } catch (e) {
      console.error('pinteg build failed', e);
    }

    requestAnimationFrame(() => {
      try {
        if (inputObject && typeof inputObject === 'object') {
          Object.keys(inputObject).forEach((key) => {
            const val = inputObject[key];
            let el = root.querySelector(`[name="${key}"]`) as HTMLElement | null || root.querySelector(`#${key}`) as HTMLElement | null;
            if (!el) el = root.querySelector(`[data-key="${key}"]`) as HTMLElement | null;
            if (el) {
              if ((el as HTMLInputElement).value !== undefined) {
                (el as HTMLInputElement).value = typeof val === 'object' ? JSON.stringify(val) : String(val);
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
              }
            }
          });
        }
      } catch (e) {
        console.error('apply inputObject failed', e);
      }

      try {
        if (readonly) {
          const inputs = root.querySelectorAll('input, textarea, select, button');
          inputs.forEach((i) => {
            (i as HTMLInputElement).disabled = true;
            (i as HTMLElement).setAttribute('aria-readonly', 'true');
          });
        }
      } catch (e) {
        console.error('apply readonly failed', e);
      }
    });

    return () => {
      if (root) root.innerHTML = '';
    };
  }, [schema, readonly, inputObject]);

  return <div id={containerId} ref={containerRef} />;
};

export default PintegViewer;
