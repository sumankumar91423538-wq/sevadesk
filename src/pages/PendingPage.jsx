import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { useSearch } from '../hooks/useSearch';
import { customerService } from '../services/customerService';
import toast from 'react-hot-toast';
import RecordsTable from '../components/records/RecordsTable';
import RecordCard from '../components/records/RecordCard';
import SearchBar from '../components/records/SearchBar';
import Pagination from '../components/records/Pagination';
import EditModal from '../components/records/EditModal';
import DocumentViewerModal from '../components/records/DocumentViewerModal';
import { SkeletonCard, SkeletonText } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import { ROWS_PER_PAGE_OPTIONS } from '../utils/constants';

export default function PendingPage() {
  const { searchTerm, setSearchTerm, debouncedTerm } = useSearch(300);
  const [customers, setCustomers] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useState({ page: 1, perPage: ROWS_PER_PAGE_OPTIONS[0], sortBy: 'created_at', sortOrder: 'asc' });

  const [editRecord, setEditRecord] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);

  const fetchPending = useCallback(async () => {
    setLoading(true);
    try {
      const { data, count } = await customerService.fetchByStatus(['Pending', 'Processing'], {
        ...params,
        search: debouncedTerm,
      });
      setCustomers(data);
      setTotalCount(count);
    } catch (error) {
      toast.error('Failed to fetch pending records');
    } finally {
      setLoading(false);
    }
  }, [params, debouncedTerm]);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const handleMarkComplete = async (record) => {
    try {
      await customerService.updateCustomer(record.id, { status: 'Completed' });
      toast.success(`${record.customer_name}'s record marked as completed`);
      fetchPending();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const totalPages = Math.ceil(totalCount / params.perPage);

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Pending Work</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Track and complete ongoing applications.
          </p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search pending records..." />
      </motion.div>

      <motion.div variants={fadeUp}>
        {loading ? (
          <div className="space-y-4">
             <div className="hidden sm:block">
              <div className="card p-6"><SkeletonText lines={10} /></div>
            </div>
            <div className="sm:hidden space-y-4">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        ) : customers.length === 0 ? (
          <EmptyState title="No pending work" description="All caught up! You have no pending or processing applications." />
        ) : (
          <>
            <div className="hidden sm:block">
              <RecordsTable
                records={customers}
                onSort={(sortBy, sortOrder) => setParams(p => ({ ...p, sortBy, sortOrder }))}
                sortBy={params.sortBy}
                sortOrder={params.sortOrder}
                onEdit={setEditRecord}
                onViewDoc={setViewRecord}
                onMarkComplete={handleMarkComplete}
              />
            </div>

            <div className="sm:hidden space-y-4">
              {customers.map(record => (
                <RecordCard
                  key={record.id}
                  record={record}
                  onEdit={setEditRecord}
                  onViewDoc={setViewRecord}
                  onMarkComplete={handleMarkComplete}
                />
              ))}
            </div>

            <Pagination
              currentPage={params.page}
              totalPages={totalPages}
              totalCount={totalCount}
              perPage={params.perPage}
              onPageChange={(page) => setParams(p => ({ ...p, page }))}
              onPerPageChange={(perPage) => setParams(p => ({ ...p, perPage, page: 1 }))}
            />
          </>
        )}
      </motion.div>

      <EditModal
        isOpen={!!editRecord}
        onClose={() => setEditRecord(null)}
        record={editRecord}
        onSuccess={fetchPending}
      />

      <DocumentViewerModal
        isOpen={!!viewRecord}
        onClose={() => setViewRecord(null)}
        record={viewRecord}
      />
    </motion.div>
  );
}
