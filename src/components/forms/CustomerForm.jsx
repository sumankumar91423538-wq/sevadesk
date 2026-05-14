import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { customerSchema } from '../../utils/validators';
import { ALLOWED_DOC_TYPES, ALLOWED_PHOTO_TYPES, MAX_FILE_SIZE, MAX_PHOTO_SIZE } from '../../utils/constants';
import { customerService } from '../../services/customerService';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../hooks/useAuth';
import Input from '../common/Input';
import Button from '../common/Button';
import ServiceDropdown from './ServiceDropdown';
import StatusDropdown from './StatusDropdown';
import FileUpload from './FileUpload';

export default function CustomerForm({ onSuccess }) {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // File states
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      status: 'Pending',
      service_type: '',
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const toastId = toast.loading('Saving customer entry...');

    try {
      // 1. Insert customer record first to get ID
      const newCustomer = await customerService.addCustomer({
        ...data,
        created_by: user.id,
      });

      // 2. Upload files if any
      let documentUrl = null;
      let photoUrl = null;

      if (aadhaarFile) {
        toast.loading('Uploading Aadhaar...', { id: toastId });
        documentUrl = await storageService.uploadDocument(aadhaarFile, newCustomer.id);
      } else if (panFile) {
        toast.loading('Uploading PAN...', { id: toastId });
        documentUrl = await storageService.uploadDocument(panFile, newCustomer.id);
      }

      if (photoFile) {
        toast.loading('Uploading Photo...', { id: toastId });
        photoUrl = await storageService.uploadPhoto(photoFile, newCustomer.id);
      }

      // 3. Update customer record with file URLs if uploaded
      if (documentUrl || photoUrl) {
        await customerService.updateCustomer(newCustomer.id, {
          ...(documentUrl && { document_url: documentUrl }),
          ...(photoUrl && { profile_photo_url: photoUrl }),
        });
      }

      toast.success('Entry saved successfully!', { id: toastId });
      
      // Reset form
      reset();
      setAadhaarFile(null);
      setPanFile(null);
      setPhotoFile(null);
      
      if (onSuccess) onSuccess();
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Failed to save entry', { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Details */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">1</span>
          Personal Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Customer Name"
            placeholder="John Doe"
            required
            {...register('customer_name')}
            error={errors.customer_name?.message}
          />
          <Input
            label="Father's/Husband's Name"
            placeholder="Jane Doe"
            {...register('father_name')}
            error={errors.father_name?.message}
          />
          <Input
            label="Mobile Number"
            type="tel"
            placeholder="9876543210"
            required
            maxLength={10}
            {...register('mobile_number')}
            error={errors.mobile_number?.message}
          />
          <div className="md:col-span-2">
            <Input
              label="Address"
              placeholder="123 Main St, City, State, PIN"
              {...register('address')}
              error={errors.address?.message}
            />
          </div>
        </div>
      </div>

      {/* Service Details */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">2</span>
          Service Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ServiceDropdown
            label="Service Type"
            required
            {...register('service_type')}
            error={errors.service_type?.message}
          />
          <StatusDropdown
            label="Status"
            required
            {...register('status')}
            error={errors.status?.message}
          />
          <Input
            label="Aadhaar Number"
            placeholder="1234 5678 9012"
            maxLength={12}
            {...register('aadhaar_number')}
            error={errors.aadhaar_number?.message}
          />
          <Input
            label="PAN Number"
            placeholder="ABCDE1234F"
            maxLength={10}
            className="uppercase"
            {...register('pan_number')}
            error={errors.pan_number?.message}
          />
          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Notes (Optional)
            </label>
            <textarea
              className={`input-field min-h-[100px] resize-y ${
                errors.notes ? 'border-error' : ''
              }`}
              placeholder="Any additional information..."
              {...register('notes')}
            />
            {errors.notes && (
              <p className="text-sm text-error">{errors.notes.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Document Uploads */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">3</span>
          Documents
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FileUpload
            label="Customer Photo"
            accept={ALLOWED_PHOTO_TYPES}
            maxSize={MAX_PHOTO_SIZE}
            value={photoFile}
            onChange={setPhotoFile}
            onClear={() => setPhotoFile(null)}
          />
          <FileUpload
            label="Aadhaar Document"
            accept={ALLOWED_DOC_TYPES}
            maxSize={MAX_FILE_SIZE}
            value={aadhaarFile}
            onChange={setAadhaarFile}
            onClear={() => setAadhaarFile(null)}
          />
          <FileUpload
            label="PAN Document"
            accept={ALLOWED_DOC_TYPES}
            maxSize={MAX_FILE_SIZE}
            value={panFile}
            onChange={setPanFile}
            onClear={() => setPanFile(null)}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            reset();
            setAadhaarFile(null);
            setPanFile(null);
            setPhotoFile(null);
          }}
          disabled={isSubmitting}
        >
          Reset
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          icon={!isSubmitting ? Save : null}
        >
          Save Entry
        </Button>
      </div>
    </form>
  );
}
