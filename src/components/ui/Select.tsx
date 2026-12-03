import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

const Select: React.FC<SelectProps> = ({ label, options, id, ...props }) => {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;

  return (
    <div className="select-group">
      {label && <label htmlFor={selectId}>{label}</label>}
      <select id={selectId} {...props}>
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default Select;
