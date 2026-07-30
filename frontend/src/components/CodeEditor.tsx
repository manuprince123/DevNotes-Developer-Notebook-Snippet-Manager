import { useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language?: string;
  readOnly?: boolean;
  placeholder?: string;
  error?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language = '',
  readOnly = false,
  placeholder = 'Paste your code here...',
  error,
}) => {
  const [copied, setCopied] = useState(false);
  const { success } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      success('Code copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className={`relative rounded-xl overflow-hidden border transition-colors
                     ${error
                       ? 'border-red-500'
                       : 'border-gray-200 dark:border-dark-border focus-within:border-primary-500'
                     }`}>
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2
                      bg-gray-100 dark:bg-dark-surface border-b border-gray-200 dark:border-dark-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          {language && (
            <span className="text-xs font-mono text-gray-500 dark:text-gray-400 ml-2">
              {language}
            </span>
          )}
        </div>
        {value && (
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-medium
                       text-gray-500 hover:text-primary-500 dark:text-gray-400 dark:hover:text-primary-400
                       transition-colors px-2 py-1 rounded-md hover:bg-gray-200 dark:hover:bg-dark-hover"
          >
            {copied ? (
              <><FiCheck className="w-3.5 h-3.5 text-green-500" /> Copied!</>
            ) : (
              <><FiCopy className="w-3.5 h-3.5" /> Copy</>
            )}
          </button>
        )}
      </div>

      {/* Code textarea */}
      <textarea
        id="code-editor"
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        readOnly={readOnly}
        placeholder={readOnly ? '' : placeholder}
        rows={readOnly ? Math.max(10, value.split('\n').length + 2) : 16}
        spellCheck={false}
        className={`
          w-full px-4 py-4 font-mono text-sm leading-relaxed resize-y
          bg-gray-50 dark:bg-dark-bg text-gray-900 dark:text-gray-100
          placeholder-gray-400 outline-none
          ${readOnly ? 'cursor-default select-all' : ''}
        `}
        style={{ minHeight: '200px', tabSize: 2 }}
      />

      {error && (
        <p className="text-red-500 text-xs px-4 py-2 bg-red-50 dark:bg-red-900/10">{error}</p>
      )}
    </div>
  );
};

export default CodeEditor;
