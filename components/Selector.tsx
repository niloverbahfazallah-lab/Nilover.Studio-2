
import React from 'react';

interface SelectorProps<T extends string> {
  id: string;
  label: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
}

const Selector = <T extends string>({ id, label, options, value, onChange }: SelectorProps<T>) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-300">
        {label}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-2 block w-full pl-3 pr-10 py-2 text-base bg-slate-800 border-slate-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Selector;
