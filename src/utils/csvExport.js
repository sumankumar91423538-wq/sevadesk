import { format } from 'date-fns';

export const generateCSV = (data, columns) => {
  if (!data || data.length === 0) return '';

  const headers = columns.map((col) => col.label).join(',');
  const rows = data.map((row) =>
    columns
      .map((col) => {
        let value = row[col.key] ?? '';
        // Escape commas and quotes in CSV
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          value = `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      })
      .join(',')
  );

  return [headers, ...rows].join('\n');
};

export const downloadCSV = (data, columns, filenamePrefix = 'sevaDesk_export') => {
  const csv = generateCSV(data, columns);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStr = format(new Date(), 'yyyy-MM-dd');
  link.href = url;
  link.download = `${filenamePrefix}_${dateStr}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const EXPORT_COLUMNS = [
  { key: 'customer_name', label: 'Customer Name' },
  { key: 'father_name', label: 'Father Name' },
  { key: 'mobile_number', label: 'Mobile Number' },
  { key: 'aadhaar_number', label: 'Aadhaar Number' },
  { key: 'pan_number', label: 'PAN Number' },
  { key: 'service_type', label: 'Service Type' },
  { key: 'status', label: 'Status' },
  { key: 'address', label: 'Address' },
  { key: 'notes', label: 'Notes' },
  { key: 'created_at', label: 'Created At' },
  { key: 'updated_at', label: 'Updated At' },
];
