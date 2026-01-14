
import React from 'react';

interface FormFieldProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  as?: 'input' | 'textarea';
  rows?: number;
  tooltipText?: string;
}

const FormField: React.FC<FormFieldProps> = ({ label, name, value, onChange, type = 'text', placeholder, required = false, as = 'input', rows, tooltipText }) => {
  const commonProps = {
    id: name,
    name,
    value,
    onChange,
    placeholder: placeholder || `Enter ${label.toLowerCase()}...`,
    required,
    'aria-required': required,
    className: "mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md shadow-sm py-2 px-3 text-gray-200 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm transition duration-150"
  };
  
  const tooltipId = `${name.replace(/\./g, '-')}-tooltip`;

  return (
    <div>
      <div className="flex items-center space-x-1.5">
        <label htmlFor={name} className="text-sm font-medium text-slate-300">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
        {tooltipText && (
          <div className="relative group flex items-center">
            <button
              type="button"
              className="text-slate-500 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-sky-500 rounded-full transition-colors"
              aria-describedby={tooltipId}
              aria-label={`More information about ${label}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </button>
            <div
              id={tooltipId}
              role="tooltip"
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs bg-slate-800 border border-slate-700 text-white text-sm rounded-lg py-2 px-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none z-10"
            >
              {tooltipText}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-slate-800"></div>
            </div>
          </div>
        )}
      </div>
      {as === 'textarea' ? (
        <textarea {...commonProps} rows={rows || 3}></textarea>
      ) : (
        <input {...commonProps} type={type} />
      )}
    </div>
  );
};

export default FormField;
