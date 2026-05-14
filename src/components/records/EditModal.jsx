import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save } from 'lucide-react';
import { customerSchema } from '../../utils/validators';
import { customerService } from '../../services/customerService';
import toast from 'react-hot-toast';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import ServiceDropdown from '../forms/ServiceDropdown';
import StatusDropdown from '../forms/StatusDropdown';

export default function EditModal({ isOpen, onClose, record, onSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(customerSchema),
    defaultValues: record || {},
  });

  useEffect(() => {
    if (record) {
      reset(record);
    }
  }, [record, reset]);

  const onSubmit = async (data) => {
    if (!isDirty) {
      onClose();
      return;
    }

    setIsSubmitting(true);
    try {
      await customerService.updateCustomer(record.id, data);
      toast.success('Record updated successfully');
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to update record');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!record) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Customer Record" size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Customer Name"
            {...register('customer_name')}
            error={errors.customer_name?.message}
          />
          <Input
            label="Mobile Number"
            {...register('mobile_number')}
            error={errors.mobile_number?.message}
          />
          <ServiceDropdown
            label="Service Type"
            {...register('service_type')}
            error={errors.service_type?.message}
          />
          <StatusDropdown
            label="Status"
            {...register('status')}
            error={errors.status?.message}
          />
          <Input
            label="Aadhaar Number"
            {...register('aadhaar_number')}
            error={errors.aadhaar_number?.message}
          />
          <Input
            label="PAN Number"
            {...register('pan_number')}
            error={errors.pan_number?.message}
          />
        </div>
        
        <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-gray-700/50">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting} icon={!isSubmitting ? Save : null}>
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
