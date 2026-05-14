import { z } from 'zod';

export const customerSchema = z.object({
  customer_name: z
    .string()
    .min(1, 'Customer name is required')
    .max(100, 'Name too long'),
  father_name: z
    .string()
    .max(100, 'Name too long')
    .optional()
    .or(z.literal('')),
  mobile_number: z
    .string()
    .min(1, 'Mobile number is required')
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  aadhaar_number: z
    .string()
    .regex(/^\d{12}$/, 'Aadhaar must be exactly 12 digits')
    .optional()
    .or(z.literal('')),
  pan_number: z
    .string()
    .regex(/^[A-Z]{5}\d{4}[A-Z]$/, 'PAN format: AAAAA9999A')
    .optional()
    .or(z.literal('')),
  address: z
    .string()
    .max(500, 'Address too long')
    .optional()
    .or(z.literal('')),
  service_type: z
    .string()
    .min(1, 'Service type is required'),
  status: z
    .string()
    .min(1, 'Status is required'),
  notes: z
    .string()
    .max(1000, 'Notes too long')
    .optional()
    .or(z.literal('')),
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters'),
});

export const settingsSchema = z.object({
  shop_name: z
    .string()
    .min(1, 'Shop name is required')
    .max(100, 'Name too long'),
  shop_address: z
    .string()
    .max(500, 'Address too long')
    .optional()
    .or(z.literal('')),
  contact_number: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number')
    .optional()
    .or(z.literal('')),
});

export const validateFile = (file, allowedTypes, maxSize) => {
  if (!allowedTypes.includes(file.type)) {
    return `File type not allowed. Accepted: ${allowedTypes.join(', ')}`;
  }
  if (file.size > maxSize) {
    const sizeMB = (maxSize / (1024 * 1024)).toFixed(0);
    return `File size exceeds ${sizeMB} MB limit`;
  }
  return null;
};
