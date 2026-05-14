import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, CreditCard, Clock, CheckCircle, Users } from 'lucide-react';
import { fadeUp, staggerContainer } from '../animations/variants';
import { reportService } from '../services/reportService';
import { customerService } from '../services/customerService';
import KPICard from '../components/dashboard/KPICard';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';
import DailyLineChart from '../components/charts/DailyLineChart';
import ServicePieChart from '../components/charts/ServicePieChart';
import { SkeletonCard } from '../components/common/Skeleton';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [kpiData, setKpiData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [recentEntries, setRecentEntries] = useState([]);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [kpi, lineData, pie, recent] = await Promise.all([
        reportService.getKPIData(),
        reportService.getLast7DaysData(),
        reportService.getServiceBreakdown(),
        customerService.getRecentEntries(5)
      ]);
      setKpiData(kpi);
      setChartData(lineData);
      setPieData(pie);
      setRecentEntries(recent);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      <motion.div variants={fadeUp}>
        <h2 className="section-title">Dashboard Overview</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here's what's happening at your shop today.
        </p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <KPICard
            title="Today's Aadhaar"
            value={kpiData?.todayAadhaar || 0}
            icon={Fingerprint}
            color="indigo"
            delay={0}
          />
          <KPICard
            title="Today's PAN"
            value={kpiData?.todayPAN || 0}
            icon={CreditCard}
            color="emerald"
            delay={0.1}
          />
          <KPICard
            title="Pending Work"
            value={kpiData?.pending || 0}
            icon={Clock}
            color="amber"
            delay={0.2}
          />
          <KPICard
            title="Completed"
            value={kpiData?.completed || 0}
            icon={CheckCircle}
            color="blue"
            delay={0.3}
          />
          <KPICard
            title="Total Customers"
            value={kpiData?.total || 0}
            icon={Users}
            color="purple"
            delay={0.4}
            className="col-span-2 lg:col-span-1"
          />
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={fadeUp} className="lg:col-span-2">
          {loading ? <SkeletonCard /> : <DailyLineChart data={chartData} />}
        </motion.div>
        <motion.div variants={fadeUp} className="lg:col-span-1">
          {loading ? <SkeletonCard /> : <ServicePieChart data={pieData} />}
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={fadeUp} className="lg:col-span-2">
          {loading ? <SkeletonCard /> : <RecentActivity activities={recentEntries} />}
        </motion.div>
        <motion.div variants={fadeUp} className="lg:col-span-1">
          <QuickActions />
        </motion.div>
      </div>
    </motion.div>
  );
}
