import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { customerService } from '../../services/customerService';
import toast from 'react-hot-toast';
import Modal from '../common/Modal';
import Button from '../common/Button';

export default function DeleteConfirmModal({ isOpen, onClose, record, onSuccess }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await customerService.deleteCustomer(record.id);
      toast.success(`${record.customer_name}'s record has been deleted`);
      onSuccess();
      onClose();
    } catch (error) {
      toast.error(error.message || 'Failed to delete record');
    } finally {
      setIsDeleting(false);
    }
  };

  if (!record) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion" size="sm">
      <div className="flex flex-col items-center text-center py-4 space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-error">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Delete Record?</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Are you sure you want to delete the record for <strong className="text-gray-900 dark:text-white">{record.customer_name}</strong>? This action cannot be undone.
          </p>
        </div>
      </div>
      
      <div className="pt-4 flex justify-end gap-3 w-full">
        <Button type="button" variant="secondary" className="flex-1" onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button type="button" variant="danger" className="flex-1" onClick={handleDelete} loading={isDeleting}>
          Delete
        </Button>
      </div>
    </Modal>
  );
}
