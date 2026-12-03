import React from 'react';
import FormError from './FormError';

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  htmlFor: string;
  error?: string;
}

const FormField: React.FC<FormFieldProps> = ({ label, children, htmlFor, error }) => (
  <div className="form-field">
    <label htmlFor={htmlFor}>{label}</label>
    {children}
    {error && <FormError message={error} />}
  </div>
);

export default FormField;
