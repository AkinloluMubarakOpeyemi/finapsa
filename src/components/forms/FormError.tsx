import React from 'react';

interface FormErrorProps {
  message: string;
}

const FormError: React.FC<FormErrorProps> = ({ message }) => (
  <span className="form-error" role="alert">{message}</span>
);

export default FormError;
