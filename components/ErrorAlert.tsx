
import React from 'react';

interface ErrorAlertProps {
  message: string;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ message }) => (
  <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative my-4 shadow-lg" role="alert">
    <strong className="font-bold">Terjadi Kesalahan! </strong>
    <span className="block sm:inline">{message}</span>
  </div>
);

export default ErrorAlert;
