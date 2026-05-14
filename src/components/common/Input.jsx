import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, id, type = 'text', className = '', ...props },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const errorId = `${inputId}-error`;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
          {props.required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={`input-field ${
          error ? 'border-error focus:ring-red-500/30 focus:border-error' : ''
        }`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-error flex items-center gap-1" role="alert">
          <span className="inline-block w-1 h-1 bg-error rounded-full" />
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
