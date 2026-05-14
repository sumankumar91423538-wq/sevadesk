import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Moon, Sun, Download, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { fadeUp, staggerContainer } from '../animations/variants';
import { settingsSchema } from '../utils/validators';
import { useAuth } from '../hooks/useAuth';
import { useDarkMode } from '../hooks/useDarkMode';
import { settingsService } from '../services/settingsService';
import { customerService } from '../services/customerService';
import { downloadCSV, EXPORT_COLUMNS } from '../utils/csvExport';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { SkeletonCard } from '../components/common/Skeleton';

export default function SettingsPage() {
  const { user } = useAuth();
  const { isDark, toggle } = useDarkMode();
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(settingsSchema),
  });

  useEffect(() => {
    const fetchSettings = async () => {
      if (!user?.id) return;
      try {
        const settings = await settingsService.getSettings(user.id);
        if (settings) {
          reset({
            shop_name: settings.shop_name || '',
            shop_address: settings.shop_address || '',
            contact_number: settings.contact_number || '',
          });
        }
      } catch (error) {
        toast.error('Failed to load shop settings');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [user, reset]);

  const onSubmit = async (data) => {
    if (!isDirty) return;
    setIsSaving(true);
    try {
      await settingsService.upsertSettings(user.id, data);
      toast.success('Settings saved successfully');
      reset(data); // reset isDirty
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleExportBackup = async () => {
    setIsExporting(true);
    const toastId = toast.loading('Generating full database backup...');
    try {
      const data = await customerService.getAllForExport();
      if (data.length === 0) {
        toast.error('No data to export', { id: toastId });
        return;
      }
      downloadCSV(data, EXPORT_COLUMNS, 'sevaDesk_full_backup');
      toast.success('Backup downloaded successfully', { id: toastId });
    } catch (error) {
      toast.error('Failed to export backup', { id: toastId });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6 max-w-4xl mx-auto">
      <motion.div variants={fadeUp}>
        <h2 className="section-title">Settings</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your shop profile, preferences, and data.
        </p>
      </motion.div>

      {loading ? (
        <SkeletonCard />
      ) : (
        <motion.div variants={fadeUp} className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">1</span>
            Shop Information
          </h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Shop Name"
                placeholder="SevaDesk Cyber Cafe"
                required
                {...register('shop_name')}
                error={errors.shop_name?.message}
              />
              <Input
                label="Contact Number"
                type="tel"
                placeholder="9876543210"
                maxLength={10}
                {...register('contact_number')}
                error={errors.contact_number?.message}
              />
              <div className="md:col-span-2">
                <Input
                  label="Shop Address"
                  placeholder="Complete physical address..."
                  {...register('shop_address')}
                  error={errors.shop_address?.message}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" loading={isSaving} icon={!isSaving ? Save : null} disabled={!isDirty}>
                Save Changes
              </Button>
            </div>
          </form>
        </motion.div>
      )}

      <motion.div variants={fadeUp} className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">2</span>
          Appearance
        </h3>
        <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white">Dark Mode</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Switch between light and dark themes.
            </p>
          </div>
          <button
            onClick={toggle}
            className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-surface-dark ${
              isDark ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                isDark ? 'translate-x-8' : 'translate-x-1'
              } flex items-center justify-center`}
            >
              {isDark ? <Moon className="h-3 w-3 text-primary" /> : <Sun className="h-3 w-3 text-gray-400" />}
            </span>
          </button>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary flex items-center justify-center text-sm">3</span>
          Data Management
        </h3>
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 gap-4">
          <div>
            <h4 className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Full Database Backup
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Export all customer records as a CSV file for your archives.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={handleExportBackup}
            loading={isExporting}
            icon={!isExporting ? Download : null}
            className="w-full sm:w-auto"
          >
            Download Backup
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
