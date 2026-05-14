import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { useCustomers } from '../hooks/useCustomers';
import { useSearch } from '../hooks/useSearch';
import RecordsTable from '../components/records/RecordsTable';
import RecordCard from '../components/records/RecordCard';
import FilterBar from '../components/records/FilterBar';
import SearchBar from '../components/records/SearchBar';
import Pagination from '../components/records/Pagination';
import EditModal from '../components/records/EditModal';
import DeleteConfirmModal from '../components/records/DeleteConfirmModal';
import DocumentViewerModal from '../components/records/DocumentViewerModal';
import { SkeletonCard, SkeletonText } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';

export default function RecordsPage() {
  const { searchTerm, setSearchTerm, debouncedTerm } = useSearch(300);
  
  const {
    customers,
    totalCount,
    totalPages,
    loading,
    params,
    updateParams,
    setPage,
    setPerPage,
    setSort,
    refresh
  } = useCustomers({ search: debouncedTerm });

  const [editRecord, setEditRecord] = useState(null);
  const [deleteRecord, setDeleteRecord] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="section-title">All Records</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage all customer entries across all services.
          </p>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterBar params={params} updateParams={updateParams} />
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
              <SkeletonCard />
            </div>
          </div>
        ) : customers.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Desktop View */}
            <div className="hidden sm:block">
              <RecordsTable
                records={customers}
                onSort={setSort}
                sortBy={params.sortBy}
                sortOrder={params.sortOrder}
                onEdit={setEditRecord}
                onDelete={setDeleteRecord}
                onViewDoc={setViewRecord}
              />
            </div>

            {/* Mobile View */}
            <div className="sm:hidden space-y-4">
              {customers.map(record => (
                <RecordCard
                  key={record.id}
                  record={record}
                  onEdit={setEditRecord}
                  onDelete={setDeleteRecord}
                  onViewDoc={setViewRecord}
                />
              ))}
            </div>

            <Pagination
              currentPage={params.page}
              totalPages={totalPages}
              totalCount={totalCount}
              perPage={params.perPage}
              onPageChange={setPage}
              onPerPageChange={setPerPage}
            />
          </>
        )}
      </motion.div>

      <EditModal
        isOpen={!!editRecord}
        onClose={() => setEditRecord(null)}
        record={editRecord}
        onSuccess={refresh}
      />
      
      <DeleteConfirmModal
        isOpen={!!deleteRecord}
        onClose={() => setDeleteRecord(null)}
        record={deleteRecord}
        onSuccess={refresh}
      />

      <DocumentViewerModal
        isOpen={!!viewRecord}
        onClose={() => setViewRecord(null)}
        record={viewRecord}
      />
    </motion.div>
  );
}
