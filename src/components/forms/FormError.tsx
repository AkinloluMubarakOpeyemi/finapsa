import React from 'react';

interface FormErrorProps {
  message: string;
}

const FormError: React.FC<FormErrorProps> = ({ message }) => (
  <span className="form-error">{message}</span>
);

export default FormError;
