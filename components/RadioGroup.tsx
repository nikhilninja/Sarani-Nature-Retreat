
import React from 'react';

interface RadioGroupProps {
  legend: string;
  name: string;
  value: string;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const RadioGroup: React.FC<RadioGroupProps> = ({ legend, name, value, options, onChange, className }) => {
  return (
    <fieldset className={className}>
      <legend className="block text-sm font-medium text-slate-300 mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {options.map(opt => (
          <label key={opt} className="inline-flex items-center">
            <input 
              type="radio" 
              className="form-radio text-sky-500 bg-slate-600 border-slate-500 focus:ring-sky-500" 
              name={name} 
              value={opt} 
              checked={value === opt} 
              onChange={onChange} 
            />
            <span className="ml-2 text-slate-200">{opt}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default RadioGroup;
