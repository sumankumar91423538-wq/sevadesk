import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import { FileDown, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { format, startOfMonth, endOfMonth, startOfDay, endOfDay } from 'date-fns';
import { reportService } from '../services/reportService';
import { downloadCSV, EXPORT_COLUMNS } from '../utils/csvExport';
import { generatePDFReport } from '../utils/pdfExport';
import MonthlyBarChart from '../components/charts/MonthlyBarChart';
import ServicePieChart from '../components/charts/ServicePieChart';
import Button from '../components/common/Button';
import { SkeletonCard, SkeletonText } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import RecordsTable from '../components/records/RecordsTable';

export default function ReportsPage() {
  const [reportType, setReportType] = useState('daily'); // 'daily' | 'monthly' | 'service'
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'));
  
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReportData = useCallback(async () => {
    setLoading(true);
    try {
      let result = [];
      if (reportType === 'daily') {
        const selectedDate = new Date(date);
        result = await reportService.getDailyReport(selectedDate);
      } else if (reportType === 'monthly') {
        const [year, m] = month.split('-');
        result = await reportService.getMonthlyReport(parseInt(year), parseInt(m) - 1);
      } else if (reportType === 'service') {
        const [year, m] = month.split('-');
        const monthStart = startOfMonth(new Date(year, parseInt(m) - 1)).toISOString();
        const monthEnd = endOfMonth(new Date(year, parseInt(m) - 1)).toISOString();
        result = await reportService.getServiceBreakdown(monthStart, monthEnd);
      }
      setData(result);
    } catch (error) {
      toast.error('Failed to load report data');
    } finally {
      setLoading(false);
    }
  }, [reportType, date, month]);

  useEffect(() => {
    fetchReportData();
  }, [fetchReportData]);

  const handleExportCSV = () => {
    if (!data || data.length === 0) return toast.error('No data to export');
    
    // For service summary, structure is different
    if (reportType === 'service') {
      const columns = [
        { key: 'name', label: 'Service Type' },
        { key: 'value', label: 'Total Entries' },
      ];
      downloadCSV(data, columns, 'sevaDesk_service_summary');
    } else {
      downloadCSV(data, EXPORT_COLUMNS, `sevaDesk_${reportType}_report`);
    }
    toast.success('CSV Exported Successfully');
  };

  const handleExportPDF = () => {
    if (!data || data.length === 0) return toast.error('No data to export');
    if (reportType === 'service') return toast.error('PDF export not supported for service breakdown yet');
    
    let reportTitle = '';
    let dateRange = '';
    
    if (reportType === 'daily') {
      reportTitle = 'Daily Entries Report';
      dateRange = format(new Date(date), 'dd MMM yyyy');
    } else {
      reportTitle = 'Monthly Entries Report';
      const [y, m] = month.split('-');
      dateRange = format(new Date(y, parseInt(m) - 1), 'MMMM yyyy');
    }

    try {
      generatePDFReport(data, reportTitle, dateRange);
      toast.success('PDF Exported Successfully');
    } catch (err) {
      toast.error('Failed to generate PDF');
    }
  };

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="section-title">Reports & Analytics</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Generate and export business reports.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={handleExportCSV} icon={FileText} disabled={loading || data.length === 0}>
            Export CSV
          </Button>
          <Button variant="primary" onClick={handleExportPDF} icon={FileDown} disabled={loading || data.length === 0 || reportType === 'service'}>
            Export PDF
          </Button>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="card p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
          <div className="space-y-2 flex-1 max-w-xs">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="input-field cursor-pointer"
            >
              <option value="daily">Daily Report</option>
              <option value="monthly">Monthly Report</option>
              <option value="service">Service Summary</option>
            </select>
          </div>

          {reportType === 'daily' ? (
            <div className="space-y-2 flex-1 max-w-xs">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Select Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="input-field"
              />
            </div>
          ) : (
            <div className="space-y-2 flex-1 max-w-xs">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Select Month
              </label>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="input-field"
              />
            </div>
          )}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        {loading ? (
          <SkeletonCard />
        ) : data.length === 0 ? (
          <EmptyState title="No data available" description={`There is no data for the selected ${reportType === 'daily' ? 'date' : 'month'}.`} />
        ) : (
          <div className="space-y-6">
            {reportType === 'monthly' && (
              <MonthlyBarChart data={data} />
            )}
            
            {reportType === 'service' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ServicePieChart data={data} />
                <div className="card p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Summary Table</h3>
                  <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                      <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400">
                        <tr>
                          <th className="px-6 py-3 font-semibold border-b border-gray-200 dark:border-gray-800">Service Type</th>
                          <th className="px-6 py-3 font-semibold border-b border-gray-200 dark:border-gray-800 text-right">Total Entries</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {data.map((row) => (
                          <tr key={row.name}>
                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{row.name}</td>
                            <td className="px-6 py-4 text-right text-gray-600 dark:text-gray-400">{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {(reportType === 'daily' || reportType === 'monthly') && (
              <div className="card overflow-hidden">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20">
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {reportType === 'daily' ? 'Daily Entries' : 'All Entries for Month'}
                    <span className="ml-2 text-sm font-normal text-gray-500">({data.length} records)</span>
                  </h3>
                </div>
                <RecordsTable
                  records={data}
                  onSort={() => {}} // Sorting not fully implemented for reports view to keep it simple
                  sortBy="created_at"
                  sortOrder="desc"
                />
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
