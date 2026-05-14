import { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { validateFile } from '../../utils/validators';
import toast from 'react-hot-toast';

export default function FileUpload({
  label,
  accept,
  maxSize,
  onChange,
  value,
  onClear,
  error,
  isUploading = false,
  uploadProgress = 0,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const validationError = validateFile(file, accept, maxSize);
    if (validationError) {
      toast.error(validationError);
      if (inputRef.current) inputRef.current.value = '';
      return;
    }
    onChange(file);
  };

  const getFileIcon = () => {
    if (!value) return null;
    const type = typeof value === 'string' ? value : value.type;
    return type?.includes('pdf') ? (
      <FileText className="w-8 h-8 text-red-500" />
    ) : (
      <ImageIcon className="w-8 h-8 text-blue-500" />
    );
  };

  const getFileName = () => {
    if (!value) return '';
    return typeof value === 'string' ? value.split('/').pop() : value.name;
  };

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div
        className={`relative border-2 border-dashed rounded-xl p-6 transition-all duration-200 text-center ${
          isDragging
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
            : error
            ? 'border-error bg-red-50 dark:bg-red-900/10'
            : value
            ? 'border-success/50 bg-emerald-50/50 dark:bg-emerald-900/10'
            : 'border-gray-300 dark:border-gray-700 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept.join(',')}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          disabled={isUploading}
          aria-label={label}
        />

        <AnimatePresence mode="wait">
          {isUploading ? (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <Loader2 className="w-8 h-8 text-primary animate-spin mb-2" />
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                Uploading...
              </p>
              <div className="w-full max-w-xs h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </motion.div>
          ) : value ? (
            <motion.div
              key="value"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 relative z-10"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  {getFileIcon()}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[150px] sm:max-w-[200px]">
                    {getFileName()}
                  </p>
                  <p className="text-xs text-success">Ready to upload</p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onClear();
                  if (inputRef.current) inputRef.current.value = '';
                }}
                className="p-1.5 text-gray-400 hover:text-error hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                aria-label="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full mb-3 text-gray-500 dark:text-gray-400">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {accept.join(', ').replace(/application\/|image\//g, '').toUpperCase()} (Max: {maxSize / (1024 * 1024)}MB)
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && (
        <p className="text-sm text-error flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-error rounded-full" />
          {error}
        </p>
      )}
    </div>
  );
}
