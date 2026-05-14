import { useState, useEffect } from 'react';
import { Download, ExternalLink, Loader2 } from 'lucide-react';
import { storageService } from '../../services/storageService';
import toast from 'react-hot-toast';
import Modal from '../common/Modal';

export default function DocumentViewerModal({ isOpen, onClose, record }) {
  const [activeTab, setActiveTab] = useState('document'); // 'document' | 'photo'
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (isOpen && record) {
      // Auto-select tab based on available documents
      if (record.document_url) setActiveTab('document');
      else if (record.profile_photo_url) setActiveTab('photo');
      fetchUrl();
    }
  }, [isOpen, record, activeTab]);

  const fetchUrl = async () => {
    setLoading(true);
    setUrl(null);
    try {
      const path = activeTab === 'document' ? record.document_url : record.profile_photo_url;
      if (!path) return;
      
      const signedUrl = activeTab === 'document' 
        ? await storageService.getDocumentUrl(path)
        : await storageService.getPhotoUrl(path);
      
      setUrl(signedUrl);
    } catch (error) {
      toast.error('Failed to load document preview');
    } finally {
      setLoading(false);
    }
  };

  if (!record) return null;

  const hasBoth = record.document_url && record.profile_photo_url;
  const activePath = activeTab === 'document' ? record.document_url : record.profile_photo_url;
  const isPdf = activePath?.toLowerCase().includes('.pdf');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Documents: ${record.customer_name}`} size="xl">
      <div className="flex flex-col h-[70vh]">
        {hasBoth && (
          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-4 shrink-0">
            <button
              onClick={() => setActiveTab('document')}
              className={`px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'document'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Aadhaar / PAN Document
            </button>
            <button
              onClick={() => setActiveTab('photo')}
              className={`px-4 py-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'photo'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              Customer Photo
            </button>
          </div>
        )}

        <div className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden relative flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center text-gray-500">
              <Loader2 className="w-8 h-8 animate-spin mb-2" />
              <span>Loading preview...</span>
            </div>
          ) : url ? (
            isPdf ? (
              <iframe
                src={`${url}#toolbar=0`}
                className="w-full h-full border-0"
                title="Document Preview"
              />
            ) : (
              <img
                src={url}
                alt="Document Preview"
                className="max-w-full max-h-full object-contain p-2"
              />
            )
          ) : (
            <p className="text-gray-500">No document available</p>
          )}
        </div>

        {url && (
          <div className="flex justify-end gap-3 mt-4 shrink-0">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <ExternalLink className="w-4 h-4" /> Open in New Tab
            </a>
            <a
              href={url}
              download
              className="btn-primary inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Download
            </a>
          </div>
        )}
      </div>
    </Modal>
  );
}
